# Menugram

"Bu gün nə bişirək?" sualına cavab verən sadə mobil app. Tam oflayn işləyir: server və hesab yoxdur.

- **Bu gün**: əsas yemək, şorba və salat təklifi
- **Reseptlər**: axtarış, kateqoriyalar və evdə olan ərzaqlara görə seçim
- **Tarixçə**: bişirilən yeməklər

## İşə salmaq

```sh
npm install
npm start
```

Sonra iOS simulyatoru üçün `i`, Android emulyatoru üçün `a` bas və ya QR kodu Expo Go ilə oxut.

## Yoxlamaq

```sh
npm run typecheck
npm run lint
npm test
```

## Struktur

- `src/app/`: ekranlar (Expo Router)
- `src/components/`: təkrar istifadə olunan hissələr
- `src/data/recipes.json`: 207 resept. `id`-ləri dəyişmə, tarixçə onlara bağlıdır
- `src/recipes.ts`: axtarış, təsadüfi seçim, ərzaq uyğunluğu
- `src/store.tsx`: telefonda saxlanan məlumat (AsyncStorage)
