import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { I18nService } from '../i18n/i18n.service';

@Injectable()
export class LanguageInterceptor implements NestInterceptor {
  constructor(private readonly i18nService: I18nService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    
    // Extract language from query, header, or default to 'en'
    let lang = 'en';
    
    if (request.query?.lang || request.query?.language) {
      lang = (request.query.lang || request.query.language).toLowerCase();
    } else if (request.headers?.['accept-language'] || request.headers?.['x-language']) {
      const headerLang = request.headers['accept-language'] || request.headers['x-language'];
      lang = headerLang.split('-')[0].toLowerCase();
    }
    
    // Validate and normalize language
    if (!this.i18nService.isValidLanguage(lang)) {
      lang = 'en';
    }
    
    // Attach language to request object
    request.language = lang;
    
    return next.handle();
  }
}

