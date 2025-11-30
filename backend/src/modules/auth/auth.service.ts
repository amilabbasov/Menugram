import {
    Injectable,
    UnauthorizedException,
    ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { I18nService } from '../../common/i18n/i18n.service';
import { hashPassword, comparePassword } from '../../common/utils/hash.util';
import { RegisterDto } from './dtos/register.dto';
import { LoginDto } from './dtos/login.dto';
import { randomBytes } from 'crypto';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
        private configService: ConfigService,
        private i18nService: I18nService,
    ) { }

    async register(registerDto: RegisterDto, lang: string = 'en') {
        const existingUser = await this.prisma.user.findUnique({
            where: { email: registerDto.email },
        });

        if (existingUser) {
            throw new ConflictException(
                this.i18nService.translate('error.email_already_registered', lang as any)
            );
        }

        const passwordHash = await hashPassword(registerDto.password);

        const user = await this.prisma.user.create({
            data: {
                name: registerDto.name,
                surname: registerDto.surname,
                email: registerDto.email,
                passwordHash,
            },
            select: {
                id: true,
                email: true,
                name: true,
                surname: true,
                createdAt: true,
            },
        });

        const tokens = await this.generateTokens(user.id);

        return {
            user,
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
        };
    }

    async login(loginDto: LoginDto, lang: string = 'en') {
        const user = await this.prisma.user.findUnique({
            where: { email: loginDto.email },
        });

        if (!user) {
            throw new UnauthorizedException(
                this.i18nService.translate('error.invalid_credentials', lang as any)
            );
        }

        const isPasswordValid = await comparePassword(
            loginDto.password,
            user.passwordHash,
        );

        if (!isPasswordValid) {
            throw new UnauthorizedException(
                this.i18nService.translate('error.invalid_credentials', lang as any)
            );
        }

        const tokens = await this.generateTokens(user.id);

        return {
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                surname: user.surname,
                createdAt: user.createdAt,
            },
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
        };
    }

    async refresh(refreshToken: string, lang: string = 'en') {
        const tokenRecord = await this.prisma.refreshToken.findUnique({
            where: { token: refreshToken },
            include: { user: true },
        });

        if (!tokenRecord || tokenRecord.expiresAt < new Date()) {
            throw new UnauthorizedException(
                this.i18nService.translate('error.refresh_token_invalid', lang as any)
            );
        }

        // Check if refresh token is close to expiring (within 30 days)
        const now = new Date();
        const daysUntilExpiry = Math.floor(
            (tokenRecord.expiresAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
        );
        const shouldRenewRefreshToken = daysUntilExpiry <= 30;

        let newRefreshToken = refreshToken;
        let newAccessToken: string;

        if (shouldRenewRefreshToken) {
            // Delete old refresh token and generate new tokens
            await this.prisma.refreshToken.delete({
                where: { id: tokenRecord.id },
            });

            const tokens = await this.generateTokens(tokenRecord.userId);
            newRefreshToken = tokens.refreshToken;
            newAccessToken = tokens.accessToken;
        } else {
            // Only generate new access token, keep the same refresh token
            const user = await this.prisma.user.findUnique({
                where: { id: tokenRecord.userId },
                select: { email: true },
            });

            const accessTokenPayload = {
                sub: tokenRecord.userId,
                email: user?.email || ''
            };

            const accessTokenExpiresIn = this.configService.get<string>('jwt.accessTokenExpiresIn') || '10m';
            newAccessToken = this.jwtService.sign(accessTokenPayload, {
                expiresIn: accessTokenExpiresIn,
            } as any);
        }

        return {
            user: {
                id: tokenRecord.user.id,
                email: tokenRecord.user.email,
                name: tokenRecord.user.name,
                surname: tokenRecord.user.surname,
                createdAt: tokenRecord.user.createdAt,
            },
            accessToken: newAccessToken,
            refreshToken: newRefreshToken,
        };
    }

    async logout(refreshToken: string) {
        await this.prisma.refreshToken.deleteMany({
            where: { token: refreshToken },
        });
    }

    private async generateTokens(userId: number, expiresIn?: string) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { email: true },
        });

        const accessTokenPayload = {
            sub: userId,
            email: user?.email || ''
        };

        const accessTokenExpiresIn = this.configService.get<string>('jwt.accessTokenExpiresIn') || '10m';
        const accessToken = this.jwtService.sign(accessTokenPayload, {
            expiresIn: accessTokenExpiresIn,
        } as any);

        const refreshTokenValue = randomBytes(32).toString('hex');
        const expiresAt = new Date();
        const refreshExpiresIn = expiresIn || this.configService.get<string>('jwt.refreshTokenExpiresIn') || '180d';
        const days = parseInt(refreshExpiresIn.replace('d', '')) || 180;
        expiresAt.setDate(expiresAt.getDate() + days);

        await this.prisma.refreshToken.create({
            data: {
                token: refreshTokenValue,
                userId,
                expiresAt,
            },
        });

        return {
            accessToken,
            refreshToken: refreshTokenValue,
        };
    }
}

