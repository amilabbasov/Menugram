import { Injectable } from '@nestjs/common';

type Language = 'az' | 'en' | 'ru';

interface Translations {
  [key: string]: {
    az: string;
    en: string;
    ru: string;
  };
}

@Injectable()
export class I18nService {
  private readonly translations: Translations = {
    // Auth errors
    'error.email_already_registered': {
      az: 'Bu e-poçt ünvanı artıq qeydiyyatdan keçib',
      en: 'Email already registered',
      ru: 'Электронная почта уже зарегистрирована',
    },
    'error.invalid_credentials': {
      az: 'Yanlış e-poçt və ya şifrə',
      en: 'Invalid email or password',
      ru: 'Неверный email или пароль',
    },
    'error.refresh_token_invalid': {
      az: 'Yeniləmə tokeni etibarsız və ya müddəti bitib',
      en: 'Refresh token is invalid or expired',
      ru: 'Токен обновления недействителен или истек',
    },
    'error.auth_token_invalid': {
      az: 'İstifadəçi tokeni etibarsız və ya müddəti bitib',
      en: 'Authentication token is invalid or expired',
      ru: 'Токен аутентификации недействителен или истек',
    },
    'error.user_not_found': {
      az: 'İstifadəçi hesabı tapılmadı',
      en: 'User account not found',
      ru: 'Учетная запись пользователя не найдена',
    },
    'error.access_forbidden': {
      az: 'Giriş qadağandır',
      en: 'Access forbidden',
      ru: 'Доступ запрещен',
    },
    'error.validation_error': {
      az: 'Doğrulama xətası',
      en: 'Validation error',
      ru: 'Ошибка валидации',
    },
  };

  translate(key: string, lang: Language = 'en'): string {
    const translation = this.translations[key];
    if (!translation) {
      return key;
    }
    return translation[lang] || translation.en;
  }

  getSupportedLanguages(): Language[] {
    return ['az', 'en', 'ru'];
  }

  isValidLanguage(lang: string): lang is Language {
    return this.getSupportedLanguages().includes(lang as Language);
  }
}

