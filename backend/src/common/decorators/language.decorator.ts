import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const Language = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    
    // Check query parameter first
    const langFromQuery = request.query?.lang || request.query?.language;
    if (langFromQuery) {
      return langFromQuery.toLowerCase();
    }
    
    // Check header
    const langFromHeader = request.headers?.['accept-language'] || request.headers?.['x-language'];
    if (langFromHeader) {
      // Extract language code (e.g., 'en-US' -> 'en')
      const langCode = langFromHeader.split('-')[0].toLowerCase();
      return langCode;
    }
    
    // Default to English
    return 'en';
  },
);

