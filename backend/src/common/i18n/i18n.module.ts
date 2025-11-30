import { Module, Global } from '@nestjs/common';
import { I18nService } from './i18n.service';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { LanguageInterceptor } from '../interceptors/language.interceptor';

@Global()
@Module({
  providers: [
    I18nService,
    {
      provide: APP_INTERCEPTOR,
      useClass: LanguageInterceptor,
    },
  ],
  exports: [I18nService],
})
export class I18nModule {}

