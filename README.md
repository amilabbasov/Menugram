# Menugram

"Bu gün nə bişirək?" sualına cavab verən sadə mobil app. Oflayn işləyir, hesab tələb etmir. Reseptlər app-in içindədir və internet olanda Supabase-dən saatda ən çox bir dəfə yenilənir.

- **Bu gün**: əsas yemək, şorba və salat təklifi, istəsən vaxta görə
- **Reseptlər**: axtarış, kateqoriyalar, vaxt, sevimlilər və evdə olan ərzaqlara görə seçim
- **Siyahı**: reseptlərdən yığılan və paylaşıla bilən alış siyahısı
- **Tarixçə**: bişirilən yeməklər
- **Ayarlar**: dil (az, en, ru) və açıq/tünd görünüş, susmaya görə sistemdəki kimi

## İşə salmaq

```sh
npm install
npm start
```

Sonra iOS simulyatoru üçün `i`, Android emulyatoru üçün `a` bas və ya QR kodu Expo Go ilə oxut.

## Supabase

Supabase olmadan da app içindəki reseptlərlə işləyir. Qoşmaq üçün:

1. [supabase.com](https://supabase.com/dashboard)-da layihə yarat.
2. Bazanı qur:

   ```sh
   npx supabase login
   npx supabase link
   npx supabase db push --remote --include-seed
   ```

3. `.env.example` faylını `.env.local` adı ilə kopyala, ünvanı və publishable açarı yaz.

Reseptlər Supabase panelində redaktə olunur. Yeni resept `published` işarələnəndə app-də görünür, yeniliklər isə app-in növbəti açılışında tətbiq olunur. Mağazaya yeni versiya göndərməzdən əvvəl `npm run pull-catalog` ilə app-in içindəki nüsxəni yenilə.

### Çoxlu resept əlavə etmək

1. Reseptləri `content/<ad>.json` faylına yaz (nümunə: `content/caucasus.json`).
2. `npm run build-seed -- <ad>` onları yoxlayır: dillər və rəqəmlər uyğundurmu, hər ərzaq istifadə olunurmu, toyuq və lobya üçün təhlükəsizlik qeydi varmı. Problem yoxdursa, `supabase/seeds/<ad>.sql` yaranır.
3. `npx supabase db push --remote --include-seed` ilə bazaya yüklə.

Bazada artıq olan reseptlər bu yolla dəyişmir, onları Supabase panelində redaktə et.

## Yoxlamaq

```sh
npm run typecheck
npm run lint
npm test
```

## Build

[EAS Build](https://docs.expo.dev/build/introduction/) istifadə olunur, profillər `eas.json`-dadır:

```sh
npx eas-cli build -p android --profile preview     # telefona birbaşa qurulan APK
npx eas-cli build -p ios --profile simulator       # iOS simulyatoru üçün
npx eas-cli build -p all --profile production      # mağazalar üçün
```

`.env.local` build-ə düşmür. Supabase ünvanı və açarı EAS-dadır, dəyişəndə orada da yenilə: `npx eas-cli env:set`.

## Struktur

- `src/app/`: ekranlar (Expo Router)
- `src/components/`: təkrar istifadə olunan hissələr
- `src/data/catalog.json`: app-lə gələn reseptlər və ərzaqlar. `id`-ləri dəyişmə, tarixçə onlara bağlıdır
- `src/catalog.ts`: reseptlərin yüklənməsi və yenilənməsi
- `content/`: reseptlərin mənbəyi (az, en, ru)
- `supabase/`: baza sxemi və `content/`-dən yaradılan data
- `src/recipes.ts`: axtarış, təsadüfi seçim, ərzaq uyğunluğu
- `src/shopping.ts`: alış siyahısının məntiqi
- `src/icons/`: app-in ikonları, `npm run build-icons` yaradır
- `src/strings.ts`: interfeysin mətnləri üç dildə
- `src/theme.ts`: açıq və tünd rənglər
- `src/settings.tsx`: seçilmiş dil və görünüş
- `src/store.tsx`: telefonda saxlanan məlumat (AsyncStorage)
