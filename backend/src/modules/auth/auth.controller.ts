import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dtos/register.dto';
import { LoginDto } from './dtos/login.dto';
import { RefreshDto } from './dtos/refresh.dto';
import { LogoutDto } from './dtos/logout.dto';
import { ErrorResponseDto } from '../../common/dtos/error-response.dto';
import { Public } from '../../common/decorators/public.decorator';
import { Language } from '../../common/decorators/language.decorator';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Public()
  @Post('register')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Register a new user' })
  @ApiQuery({ name: 'lang', required: false, type: String, description: 'Language code (az, en, ru). Default: en' })
  @ApiBody({ type: RegisterDto })
  @ApiResponse({
    status: 200,
    description: 'User successfully registered',
    schema: {
      example: {
        user: {
          id: 1,
          email: 'john.doe@example.com',
          name: 'John',
          surname: 'Doe',
          createdAt: '2025-11-30T12:00:00.000Z',
        },
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6...',
      },
    },
  })
  @ApiResponse({
    status: 409,
    description: 'Email already registered (message language depends on lang parameter)',
    type: ErrorResponseDto,
    schema: {
      example: {
        statusCode: 409,
        message: 'Email already registered',
        error: 'Conflict',
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Validation error',
    type: ErrorResponseDto,
    schema: {
      example: {
        statusCode: 400,
        message: ['email must be an email', 'password must be longer than or equal to 6 characters'],
        error: 'Bad Request',
      },
    },
  })
  async register(@Body() registerDto: RegisterDto, @Language() lang: string) {
    return this.authService.register(registerDto, lang);
  }

  @Public()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login user' })
  @ApiQuery({ name: 'lang', required: false, type: String, description: 'Language code (az, en, ru). Default: en' })
  @ApiBody({ type: LoginDto })
  @ApiResponse({
    status: 200,
    description: 'User successfully logged in',
    schema: {
      example: {
        user: {
          id: 1,
          email: 'john.doe@example.com',
          name: 'John',
          surname: 'Doe',
          createdAt: '2025-11-30T12:00:00.000Z',
        },
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6...',
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Invalid email or password (message language depends on lang parameter)',
    type: ErrorResponseDto,
    schema: {
      example: {
        statusCode: 401,
        message: 'Invalid email or password',
        error: 'Unauthorized',
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Validation error',
    type: ErrorResponseDto,
    schema: {
      example: {
        statusCode: 400,
        message: ['email must be an email', 'password must be longer than or equal to 6 characters'],
        error: 'Bad Request',
      },
    },
  })
  async login(@Body() loginDto: LoginDto, @Language() lang: string) {
    return this.authService.login(loginDto, lang);
  }

  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Refresh access token' })
  @ApiQuery({ name: 'lang', required: false, type: String, description: 'Language code (az, en, ru). Default: en' })
  @ApiBody({ type: RefreshDto })
  @ApiResponse({
    status: 200,
    description: 'Tokens successfully refreshed',
    schema: {
      example: {
        user: {
          id: 1,
          email: 'john.doe@example.com',
          name: 'John',
          surname: 'Doe',
          createdAt: '2025-11-30T12:00:00.000Z',
        },
        accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
        refreshToken: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6...',
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Refresh token is invalid or expired (message language depends on lang parameter)',
    type: ErrorResponseDto,
    schema: {
      example: {
        statusCode: 401,
        message: 'Refresh token is invalid or expired',
        error: 'Unauthorized',
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Validation error',
    type: ErrorResponseDto,
    schema: {
      example: {
        statusCode: 400,
        message: ['refreshToken must be a string'],
        error: 'Bad Request',
      },
    },
  })
  async refresh(@Body() refreshDto: RefreshDto, @Language() lang: string) {
    return this.authService.refresh(refreshDto.refreshToken, lang);
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Logout user' })
  @ApiQuery({ name: 'lang', required: false, type: String, description: 'Language code (az, en, ru). Default: en' })
  @ApiBody({ type: LogoutDto })
  @ApiResponse({
    status: 200,
    description: 'User successfully logged out',
  })
  @ApiResponse({
    status: 401,
    description: 'Authentication token is invalid or expired (message language depends on lang parameter)',
    type: ErrorResponseDto,
    schema: {
      example: {
        statusCode: 401,
        message: 'Authentication token is invalid or expired',
        error: 'Unauthorized',
      },
    },
  })
  @ApiResponse({
    status: 403,
    description: 'Access forbidden',
    type: ErrorResponseDto,
    schema: {
      example: {
        statusCode: 403,
        message: 'Access forbidden',
        error: 'Forbidden',
      },
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Validation error',
    type: ErrorResponseDto,
    schema: {
      example: {
        statusCode: 400,
        message: ['refreshToken must be a string'],
        error: 'Bad Request',
      },
    },
  })
  async logout(@Body() logoutDto: LogoutDto, @Language() lang: string) {
    return this.authService.logout(logoutDto.refreshToken);
  }
}

