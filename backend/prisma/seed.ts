import 'dotenv/config';
import bcrypt from 'bcrypt';
import { Prisma, PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

// Mirror the runtime configuration used in PrismaService so seeding works
// with the driverAdapters setup.
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
  log: ['error', 'warn'],
});

type RecipeSeed = {
  title: string;
  type: string;
  image?: string | null;
  timeMinutes: number;
  ingredients: Prisma.InputJsonValue;
  steps: string;
};

const recipeSeeds: RecipeSeed[] = [
    {
        title: 'Toyuq qovurma',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '500g' },
                { name: 'soğan', amount: '2 ədəd' },
                { name: 'bibər', amount: '1 ədəd' },
                { name: 'duz', amount: 'zövqə görə' },
                { name: 'istiot', amount: 'zövqə görə' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq doğranır. Soğan qovrulur. Üzərinə toyuq əlavə edilir və tam bişənə qədər qovrulur. Bibər əlavə edilir və 5 dəqiqə daha bişirilir.',
        timeMinutes: 30,
    },
    {
        title: 'Noxudlu plov',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'düyü', amount: '2 stəkan' },
                { name: 'noxud', amount: '1 stəkan' },
                { name: 'kərə yağı', amount: '50g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Noxud isladılır və bişirilir. Düyü qaynadılır. Qazana yağ qoyulub düyü və noxud qat-qat düzülür. 20 dəqiqə dəmlənir.',
        timeMinutes: 60,
    },
    {
        title: 'Toyuq əriştə yeməyi',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'əriştə', amount: '300g' },
                { name: 'toyuq', amount: '400g' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq bişirilir və didilir. Soğan qovrulur. Əriştə əlavə olunur. Üzərinə toyuq və bulyon əlavə edilərək yumşalana qədər bişirilir.',
        timeMinutes: 25,
    },
    {
        title: 'Spagetti Bolognese',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'spagetti', amount: '300g' },
                { name: 'mal əti qiyməsi', amount: '300g' },
                { name: 'pomidor sousu', amount: '200ml' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qiymə qovrulur. Pomidor sousu əlavə olunur və 15 dəqiqə bişirilir. Spagetti qaynadılır və sousla qarışdırılır.',
        timeMinutes: 35,
    },
    {
        title: 'Kartoflu toyuq sobada',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'toyuq budları', amount: '4 ədəd' },
                { name: 'kartof', amount: '4 ədəd' },
                { name: 'sarımsaq', amount: '3 diş' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq və kartof doğranır. Duz, istiot və sarımsaqla qarışdırılır. Sobada 45 dəqiqə bişirilir.',
        timeMinutes: 60,
    },
    {
        title: 'Düyülü küftə',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'qiymə', amount: '400g' },
                { name: 'düyü', amount: '0.5 stəkan' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qiymə, düyü və rəndələnmiş soğan qarışdırılır. Top şəklində hazırlanır və suda bişirilir.',
        timeMinutes: 40,
    },
    {
        title: 'Toyuqla qarabaşaq',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'qarabaşaq', amount: '1 stəkan' },
                { name: 'toyuq filesi', amount: '300g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur, üzərinə qarabaşaq və su əlavə edilərək bişirilir.',
        timeMinutes: 25,
    },
    {
        title: 'Makaron kotletlə',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'makaron', amount: '300g' },
                { name: 'kotlet', amount: '4 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Makaron qaynadılır. Kotlet ayrıca qızardılır. Birlikdə servis olunur.',
        timeMinutes: 20,
    },
    {
        title: 'Basdırma',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'quzu əti', amount: '500g' },
                { name: 'soğan', amount: '2 ədəd' },
                { name: 'pomidor', amount: '2 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ət, soğan və pomidor qazana düzülür. Aşağı odda 1 saat bişirilir.',
        timeMinutes: 90,
    },
    {
        title: 'Tərəvəzli toyuq wok',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '300g' },
                { name: 'yerkökü', amount: '1 ədəd' },
                { name: 'bibər', amount: '1 ədəd' },
                { name: 'soya sousu', amount: '2 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur, tərəvəzlər əlavə olunur. Soya sousu ilə 10 dəqiqə bişirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Ləvəngili toyuq filesi',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '500g' },
                { name: 'qoz', amount: '100g' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'narşərab', amount: '2 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq filesi doğranır. Qoz, soğan və narşərab blenderdən keçirilir. Qarışıq toyuğa sürtülür və 20 dəqiqə sobada bişirilir.',
        timeMinutes: 35,
    },
    {
        title: 'Ətli lobya',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'qırmızı lobya', amount: '1 stəkan' },
                { name: 'qiymə', amount: '300g' },
                { name: 'pomidor pastası', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Lobya isladılıb bişirilir. Qiymə qovrulur, pomidor pastası əlavə edilir. Lobya ilə birlikdə 15 dəqiqə qaynadılır.',
        timeMinutes: 50,
    },
    {
        title: 'Fırında limonlu somon',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'somon file', amount: '2 ədəd' },
                { name: 'limon', amount: '1 ədəd' },
                { name: 'kərə yağı', amount: '20g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Somon duzlanır. Üzərinə limon dilimləri qoyulur. Kərə yağı əlavə edilərək 15 dəqiqə sobada bişirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Qovurma düyü ilə',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'quzu əti', amount: '400g' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'düyü', amount: '1.5 stəkan' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ət qovrulur, soğan əlavə edilir. Ayrı qazana düyü qoyulur. Ət düyü ilə birlikdə servis edilir.',
        timeMinutes: 55,
    },
    {
        title: 'Pendirli toyuq rulosu',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '4 ədəd' },
                { name: 'pendir', amount: '100g' },
                { name: 'şüyüd', amount: '1 dəstə' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq filesi döyülür. İçinə pendir və şüyüd qoyularaq bükülür. Sobada 25 dəqiqə bişirilir.',
        timeMinutes: 35,
    },
    {
        title: 'Ətli kərəviz yeməyi',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'mal əti', amount: '400g' },
                { name: 'kərəviz', amount: '2 ədəd' },
                { name: 'yerkökü', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Mal əti qovrulur. Doğranmış kərəviz və yerkökü əlavə olunur. 30–35 dəqiqə bişirilir.',
        timeMinutes: 45,
    },
    {
        title: 'Tərəvəzli bulqur pilavı',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'bulqur', amount: '1 stəkan' },
                { name: 'bibər', amount: '1 ədəd' },
                { name: 'pomidor', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Tərəvəzlər qovrulur. Üzərinə bulqur və su əlavə edilərək yumşalana qədər bişirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Kotlet kartof püresi ilə',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'qiymə', amount: '400g' },
                { name: 'kartof', amount: '5 ədəd' },
                { name: 'kərə yağı', amount: '30g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kotlet hazırlanır və qızardılır. Kartof qaynadılır və püre halına gətirilir. Birlikdə servis edilir.',
        timeMinutes: 40,
    },
    {
        title: 'Qaymaqda toyuq',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '400g' },
                { name: 'qaymaq', amount: '200ml' },
                { name: 'sarımsaq', amount: '2 diş' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Qaymaq və sarımsaq əlavə edilərək 10 dəqiqə bişirilir.',
        timeMinutes: 25,
    },
    {
        title: 'Fesəli toyuqla',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'lavaş', amount: '3 ədəd' },
                { name: 'toyuq', amount: '300g' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq və soğan qovrulur. Lavaşa qoyularaq bükülür. Sobada 10 dəqiqə qızardılır.',
        timeMinutes: 20,
    },
    {
        title: 'Ətli kartof yeməyi',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'mal əti', amount: '400g' },
                { name: 'kartof', amount: '5 ədəd' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'tomat pastası', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ət qovrulur, soğan əlavə edilir. Kartoflar doğranıb əlavə olunur. Su və tomat pastası əlavə edilərək 35–40 dəqiqə bişirilir.',
        timeMinutes: 50,
    },
    {
        title: 'Toyuq ləvəngi (sadə versiya)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq', amount: '1 kiçik' },
                { name: 'qoz', amount: '80g' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'narşərab', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qoz və soğan blenderdən keçirilir, narşərabla qarışdırılır. Toyuğun içinə doldurulur və 45 dəqiqə sobada bişirilir.',
        timeMinutes: 60,
    },
    {
        title: 'Mal əti stroqanof',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'mal filesi', amount: '300g' },
                { name: 'qaymaq', amount: '150ml' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'göbələk', amount: '100g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ət nazik doğranır, qovrulur. Soğan və göbələk əlavə edilir. Qaymaq tökülür və 10 dəqiqə bişirilir.',
        timeMinutes: 30,
    },
    {
        title: 'Tərəvəzli kuskus toyuqla',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'kuskus', amount: '1 stəkan' },
                { name: 'toyuq filesi', amount: '300g' },
                { name: 'bibər', amount: '1 ədəd' },
                { name: 'yerkökü', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur, tərəvəzlər əlavə olunur. Kuskus qaynar su ilə dəmlənir və qarışdırılır.',
        timeMinutes: 25,
    },
    {
        title: 'Qaymaqlı göbələkli makaron',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'makaron', amount: '250g' },
                { name: 'göbələk', amount: '150g' },
                { name: 'qaymaq', amount: '150ml' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Göbələk qovrulur. Qaymaq əlavə edilir. Makaron qaynadılır və sousla qarışdırılır.',
        timeMinutes: 20,
    },
    {
        title: 'Fasulye tava (Türk mətbəxi)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'yaşıl lobya', amount: '400g' },
                { name: 'pomidor', amount: '2 ədəd' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Lobya yağda qovrulur. Soğan və pomidor əlavə olunur. 30 dəqiqə bişirilir.',
        timeMinutes: 35,
    },
    {
        title: 'Sobada krem souslu kartof',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'kartof', amount: '4 ədəd' },
                { name: 'krem', amount: '200ml' },
                { name: 'pendir', amount: '80g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kartof dilimlənir, krem və pendir əlavə olunub sobada 25 dəqiqə bişirilir.',
        timeMinutes: 30,
    },
    {
        title: 'Toyuqlu qreçka tavada',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'qarabaşaq (qreçka)', amount: '1 stəkan' },
                { name: 'toyuq filesi', amount: '250g' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq və soğan qovrulur. Qreçka əlavə olunub su tökülür və bişirilir.',
        timeMinutes: 25,
    },
    {
        title: 'Ət qutabı (sadə ev versiyası)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'lavaş', amount: '2 ədəd' },
                { name: 'qiymə', amount: '200g' },
                { name: 'soğan', amount: '1/2 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qiymə və soğan qovrulur. Lavaşa qoyulub qatlanır və tavada qızardılır.',
        timeMinutes: 15,
    },
    {
        title: 'Toyuq danqalı (sadə versiya)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq qanadları', amount: '8 ədəd' },
                { name: 'soya sousu', amount: '2 x.q.' },
                { name: 'bal', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qanadlar souslara bulandırılır və sobada 30 dəqiqə bişirilir.',
        timeMinutes: 35,
    },
    {
        title: 'Ətli badımcan dolması',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'badımcan', amount: '4 ədəd' },
                { name: 'qiymə', amount: '300g' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'düyü', amount: '3 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Badımcan içi çıxarılır. Qiymə, soğan və düyü qarışdırılır. Badımcanlara doldurulur və 40 dəqiqə bişirilir.',
        timeMinutes: 60,
    },
    {
        title: 'Fırında toyuq budları (marinadlı)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3–4 nəfərlik',
            items: [
                { name: 'toyuq budları', amount: '6 ədəd' },
                { name: 'yoğurt', amount: '3 x.q.' },
                { name: 'paprika', amount: '1 ç.q.' },
                { name: 'sarıkök', amount: '1/2 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Budlar yoğurt və ədviyyatlarla qarışdırılır. 45 dəqiqə sobada bişirilir.',
        timeMinutes: 55,
    },
    {
        title: 'Sarımsaqlı göbələkli toyuq',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '350g' },
                { name: 'göbələk', amount: '200g' },
                { name: 'sarımsaq', amount: '3 diş' },
                { name: 'krem', amount: '150ml' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Göbələk və sarımsaq əlavə edilir. Krem əlavə olunub 10 dəqiqə bişirilir.',
        timeMinutes: 30,
    },
    {
        title: 'Sosiska ilə makaron gratin',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'makaron', amount: '300g' },
                { name: 'sosiska', amount: '4 ədəd' },
                { name: 'pendir', amount: '100g' },
                { name: 'krem', amount: '100ml' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Makaron qaynadılır. Sosiska doğranır. Hamısı krem və pendirlə qarışdırılıb sobada 15 dəqiqə bişirilir.',
        timeMinutes: 30,
    },
    {
        title: 'Göbələkli qaymaqlı kotlet',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'qiymə', amount: '400g' },
                { name: 'göbələk', amount: '150g' },
                { name: 'qaymaq', amount: '150ml' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kotletlər hazırlanır və qızardılır. Göbələk qovrulur, qaymaq əlavə edilir və kotletlər sous ilə bişirilir.',
        timeMinutes: 45,
    },
    {
        title: 'Keto toyuq tava (pendirli)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '300g' },
                { name: 'pendir', amount: '80g' },
                { name: 'kərə yağı', amount: '20g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Üzərinə pendir əlavə edilir. Kərə yağı ilə 5 dəqiqə bişirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Qaymaqlı kartof toyuqla',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'kartof', amount: '4 ədəd' },
                { name: 'toyuq filesi', amount: '250g' },
                { name: 'qaymaq', amount: '200ml' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Kartof əlavə olunur. Qaymaq tökülüb 20–25 dəqiqə bişirilir.',
        timeMinutes: 35,
    },
    {
        title: 'Əriştəli sulu toyuq yeməyi',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'toyuq', amount: '300g' },
                { name: 'əriştə', amount: '1 stəkan' },
                { name: 'yerkökü', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq suda bişirilir. Yerkökü doğranıb əlavə edilir. Əriştə tökülür və 10 dəqiqə bişirilir.',
        timeMinutes: 40,
    },
    {
        title: 'Fırında pendirli brokoli toyuqla',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'brokoli', amount: '200g' },
                { name: 'toyuq filesi', amount: '300g' },
                { name: 'pendir', amount: '100g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Brokoli əlavə olunur. Pendir səpilərək sobada 15 dəqiqə bişirilir.',
        timeMinutes: 30,
    },
    {
        title: 'Türk usulu mənəmən (toyqlu versiya)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'yumurta', amount: '3 ədəd' },
                { name: 'pomidor', amount: '2 ədəd' },
                { name: 'toyuq', amount: '150g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Pomidor əlavə edilir. Sonda yumurta vurulur və 5 dəqiqə bişirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Qara lobya ilə toyuq qovurma',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '300g' },
                { name: 'qara lobya (konserv)', amount: '1 banka' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Soğan əlavə edilir. Lobya tökülür və 10 dəqiqə birlikdə bişirilir.',
        timeMinutes: 25,
    },
    {
        title: 'Tərəvəzli toyuq sobada',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'toyuq budları', amount: '4 ədəd' },
                { name: 'kartof', amount: '3 ədəd' },
                { name: 'yerkökü', amount: '1 ədəd' },
                { name: 'bibər', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Bütün tərəvəzlər doğranır. Toyuqla birlikdə ədviyyatlanıb sobada 45 dəqiqə bişirilir.',
        timeMinutes: 60,
    },
    {
        title: 'Ətli vermişel şorbası',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'mal əti', amount: '200g' },
                { name: 'vermişel', amount: '1 ovuc' },
                { name: 'kartof', amount: '2 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ət bişirilir. Kartof əlavə olunur. Son olaraq vermişel tökülür və yumşalana qədər bişirilir.',
        timeMinutes: 40,
    },
    {
        title: 'Sarımsaqlı pendirli toyuq döşü',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '2 ədəd' },
                { name: 'pendir', amount: '80g' },
                { name: 'sarımsaq', amount: '2 diş' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq döyülür. Sarımsaq və pendir əlavə edilərək sobada 20 dəqiqə bişirilir.',
        timeMinutes: 25,
    },
    {
        title: 'Köri souslu toyuq (sadə)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '300g' },
                { name: 'krem', amount: '150ml' },
                { name: 'köri', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Köri və krem əlavə edilir. 10 dəqiqə bişirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Ətli kartof tushonka',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'tushonka (mal əti)', amount: '1 banka' },
                { name: 'kartof', amount: '4 ədəd' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kartof və soğan qovrulur. Üzərinə tushonka əlavə olunub 15 dəqiqə bişirilir.',
        timeMinutes: 25,
    },
    {
        title: 'Quzu əti ilə düyü plovu (sadə versiya)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4–5 nəfərlik',
            items: [
                { name: 'quzu əti', amount: '400g' },
                { name: 'düyü', amount: '2 stəkan' },
                { name: 'kərə yağı', amount: '40g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Düyü dəmlənir. Ət ayrıca bişirilir və yağla qovrulur. Birlikdə servis edilir.',
        timeMinutes: 70,
    },
    {
        title: 'Toyuq dolması (sadələşmiş)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '300g' },
                { name: 'düyü', amount: '4 x.q.' },
                { name: 'soğan', amount: '1/2 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Düyü bişirilir və soğanla qovrulur. Toyuqla qarışdırılıb 20 dəqiqə bişirilir.',
        timeMinutes: 30,
    },
    {
        title: 'Tərəvəzli bulud omleti',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'yumurta', amount: '4 ədəd' },
                { name: 'bibər', amount: '1 ədəd' },
                { name: 'şüyüd', amount: '1 ovuc' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Yumurtanın ağı çalınır. Tərəvəzlər qarışdırılıb sobada 15 dəqiqə bişirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Kuskuslu tərəvəz qovurma',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'kuskus', amount: '1 stəkan' },
                { name: 'yerkökü', amount: '1 ədəd' },
                { name: 'kabak', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Tərəvəzlər qovrulur. Kuskus dəmlənir və qarışdırılır.',
        timeMinutes: 25,
    },
    {
        title: 'Qaymaqlı toyuq penne',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'penne makaron', amount: '250g' },
                { name: 'toyuq filesi', amount: '300g' },
                { name: 'qaymaq', amount: '200ml' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Makaron qaynadılır. Toyuq qovrulur və qaymaq əlavə olunur. Hamısı birləşdirilir.',
        timeMinutes: 25,
    },
    {
        title: 'Noxudlu toyuq yeməyi',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'noğud (konserv)', amount: '1 banka' },
                { name: 'toyuq budu', amount: '3 ədəd' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Soğan əlavə olunur. Noğud tökülüb 10 dəqiqə bişirilir.',
        timeMinutes: 30,
    },
    {
        title: 'Tərəvəzli yumurta dolması',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'yumurta', amount: '4 ədəd' },
                { name: 'yerkökü', amount: '1 ədəd' },
                { name: 'şüyüd', amount: '1 ovuc' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Yumurta bişirilir və içi çıxarılır. Tərəvəzlər qarışdırılıb doldurulur.',
        timeMinutes: 20,
    },
    {
        title: 'Toyuq tandır (sadə ev versiyası)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3–4 nəfərlik',
            items: [
                { name: 'toyuq budları', amount: '4 ədəd' },
                { name: 'sarıkök', amount: '1 ç.q.' },
                { name: 'sarımsaq', amount: '3 diş' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq ədviyyatlarla qarışdırılır və sobada 1 saat bişirilir.',
        timeMinutes: 70,
    },
    {
        title: 'Kələm dolması (sadələşmiş)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '5 nəfərlik',
            items: [
                { name: 'kələm yarpağı', amount: '10 ədəd' },
                { name: 'qiymə', amount: '300g' },
                { name: 'düyü', amount: '4 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qiymə və düyü qarışdırılır. Kələmə bükülür və 40 dəqiqə bişirilir.',
        timeMinutes: 55,
    },
    {
        title: 'Əriştəli toyuq plovu',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'düyü', amount: '2 stəkan' },
                { name: 'əriştə', amount: '1/2 stəkan' },
                { name: 'toyuq', amount: '300g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq ayrıca bişirilir. Əriştə yağda qovrulur və düyü ilə dəmlənir. Toyuqla servis edilir.',
        timeMinutes: 60,
    },
    {
        title: 'Pendirli kərəviz püresi ilə toyuq',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'kərəviz', amount: '2 ədəd' },
                { name: 'pendir', amount: '50g' },
                { name: 'toyuq filesi', amount: '250g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Kərəviz bişirilib püre edilir və pendir əlavə olunur.',
        timeMinutes: 35,
    },
    {
        title: 'Göbələkli quinoa tava',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'quinoa', amount: '1 stəkan' },
                { name: 'göbələk', amount: '150g' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Göbələk və soğan qovrulur. Quinoa ayrıca bişirilir və qarışdırılır.',
        timeMinutes: 25,
    },
    {
        title: 'Ətli borş (sürətli versiya)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'mal əti', amount: '300g' },
                { name: 'çuğundur', amount: '1 ədəd' },
                { name: 'kələm', amount: '1 stəkan doğranmış' },
                { name: 'yerkökü', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ət bişirilir. Tərəvəzlər grated şəkildə əlavə olunur və 20 dəqiqə bişirilir.',
        timeMinutes: 50,
    },
    {
        title: 'Toyuqlu lazanya (sadələşmiş tavada versiya)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'lavaş', amount: '3 ədəd' },
                { name: 'toyuq', amount: '250g' },
                { name: 'pendir', amount: '100g' },
                { name: 'pomidor sousu', amount: '150ml' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Lavaş qatları arasında sous və pendirlə birlikdə tavada 10 dəqiqə bişirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Ətli tərəvəz qovurma (ev üsulu)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'mal əti', amount: '350g' },
                { name: 'kartof', amount: '2 ədəd' },
                { name: 'badımcan', amount: '1 ədəd' },
                { name: 'bibər', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ət qovrulur. Ardınca kartof, badımcan və bibər əlavə olunaraq 20–25 dəqiqə bişirilir.',
        timeMinutes: 45,
    },
    {
        title: 'Fesəlili toyuq qovurma',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '300g' },
                { name: 'lavaş', amount: '2 ədəd' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq və soğan qovrulur. Lavaş kəsilib əlavə edilir və 5 dəqiqə qovrulur.',
        timeMinutes: 20,
    },
    {
        title: 'Qatıqlı bulqur yeməyi',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'bulqur', amount: '1 stəkan' },
                { name: 'qatıq', amount: '200g' },
                { name: 'sarımsaq', amount: '2 diş' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Bulqur bişirilir. Süzmə qatıq və sarımsaqla qarışdırılıb servis edilir.',
        timeMinutes: 25,
    },
    {
        title: 'Mal əti ilə düyü sıyığı',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'düyü', amount: '1 stəkan' },
                { name: 'mal əti', amount: '200g' },
                { name: 'kərə yağı', amount: '20g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ət qovrulur. Düyü az suda bişirilir və yağ əlavə edilir. Ət üzərinə qoyularaq servis edilir.',
        timeMinutes: 35,
    },
    {
        title: 'Kartoflu şorba (toyqlı)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'toyuq', amount: '200g' },
                { name: 'kartof', amount: '2 ədəd' },
                { name: 'yerkökü', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq suda bişirilir. Kartof və yerkökü əlavə edilir. 15 dəqiqə bişirilir.',
        timeMinutes: 35,
    },
    {
        title: 'Kabab üslublu tavada qiymə',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3–4 nəfərlik',
            items: [
                { name: 'qiymə', amount: '400g' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'sarıkök', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qiymə ədviyyatlarla qarışdırılır və tavada kabab kimi qızardılır.',
        timeMinutes: 25,
    },
    {
        title: 'Sobada tərəvəzli toyuq kotleti',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'qiymə (toyuq)', amount: '350g' },
                { name: 'yerkökü', amount: '1 ədəd sürtgəcdən keçirilmiş' },
                { name: 'şüyüd', amount: '1 ovuc' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Hamısı qarışdırılır, kotlet formalaşdırılır və sobada 20 dəqiqə bişirilir.',
        timeMinutes: 30,
    },
    {
        title: 'Balıq kotleti (sadə)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'balıq filesi', amount: '300g' },
                { name: 'yumurta', amount: '1 ədəd' },
                { name: 'soğan', amount: '1/2 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Balıq blenderdən keçirilir. Digər ərzaqlarla qarışdırılıb yağda qızardılır.',
        timeMinutes: 20,
    },
    {
        title: 'Fıstıqlı köri toyuq',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq', amount: '300g' },
                { name: 'fıstıq pastası', amount: '1 x.q.' },
                { name: 'köri', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Köri və fıstıq pastası əlavə edilir. 10 dəqiqə bişirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Ətli kuskus plovu',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3–4 nəfərlik',
            items: [
                { name: 'kuskus', amount: '1 stəkan' },
                { name: 'mal əti', amount: '300g' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ət qovrulur. Kuskus ayrıca dəmlənir və birləşdirilir.',
        timeMinutes: 30,
    },
    {
        title: 'Toyuqla mərci şorbası',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'qırmızı mərci', amount: '1 stəkan' },
                { name: 'toyuq filesi', amount: '200g' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq bişirilir. Mərci və soğan əlavə edilir. 20 dəqiqə bişirilib blenderdən keçirilir.',
        timeMinutes: 40,
    },
    {
        title: 'Ətli düyü dolması (sadələşmiş)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3–4 nəfərlik',
            items: [
                { name: 'üzüm yarpağı', amount: '20 ədəd' },
                { name: 'qiymə', amount: '250g' },
                { name: 'düyü', amount: '4 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qiymə və düyü qarışdırılır, yarpaqlara bükülür və 35–40 dəqiqə bişirilir.',
        timeMinutes: 55,
    },
    {
        title: 'Toyuqla brokoli qovurma',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'brokoli', amount: '200g' },
                { name: 'toyuq filesi', amount: '300g' },
                { name: 'kərə yağı', amount: '20g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Brokoli əlavə olunur və 10 dəqiqə birlikdə bişirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Tərəvəzli boranı',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3–4 nəfərlik',
            items: [
                { name: 'badımcan', amount: '2 ədəd' },
                { name: 'pomidor', amount: '2 ədəd' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Bütün tərəvəzlər doğranıb qovrulur və 25 dəqiqə bişirilir.',
        timeMinutes: 30,
    },
    {
        title: 'Toyuq kotleti düyü ilə',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'qiymə (toyuq)', amount: '350g' },
                { name: 'düyü', amount: '1.5 stəkan' },
                { name: 'yumurta', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kotlet hazırlanıb qızardılır. Düyü dəmlənir və birlikdə servis edilir.',
        timeMinutes: 40,
    },
    {
        title: 'Qaymaqlı ispanaqlı makaron',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'makaron', amount: '250g' },
                { name: 'ispanak', amount: '100g' },
                { name: 'qaymaq', amount: '150ml' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Makaron qaynadılır. Qaymaq və ispanak tavada bişirilir, sonra makaron əlavə olunur.',
        timeMinutes: 20,
    },
    {
        title: 'Mal əti ilə yaşıl noxud qovurma',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3–4 nəfərlik',
            items: [
                { name: 'mal əti', amount: '300g' },
                { name: 'yaşıl noxud', amount: '1 stəkan' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ət qovrulur. Yaşıl noxud və soğan əlavə edilərək 25 dəqiqə bişirilir.',
        timeMinutes: 35,
    },
    {
        title: 'Yumurtalı tərəvəz tava',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'yumurta', amount: '3 ədəd' },
                { name: 'kabak', amount: '1 ədəd' },
                { name: 'pomidor', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Tərəvəzlər qovrulur. Üzərinə yumurta əlavə edilərək 5 dəqiqə bişirilir.',
        timeMinutes: 15,
    },
    {
        title: 'Toyuq ətli lavaş dürməsi',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'lavaş', amount: '2 ədəd' },
                { name: 'toyuq', amount: '250g' },
                { name: 'salat yarpağı', amount: '1 ovuc' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Lavaşa tərəvəzlərlə birlikdə bükülür və yüngülcə tavada qızardılır.',
        timeMinutes: 15,
    },
    {
        title: 'Qarabaşaq (qreçka) əzələli yemək',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'qreçka', amount: '1 stəkan' },
                { name: 'mal əti', amount: '250g' },
                { name: 'kərə yağı', amount: '20g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ət qovrulur. Qreçka bişirilir və yağla qarışdırılıb birlikdə servis edilir.',
        timeMinutes: 30,
    },
    {
        title: 'Pomidorlu yumurta (sadə və tez)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'yumurta', amount: '4 ədəd' },
                { name: 'pomidor', amount: '2 ədəd' },
                { name: 'kərə yağı', amount: '15g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Pomidor qovrulur. Yumurta əlavə olunub 5 dəqiqə bişirilir.',
        timeMinutes: 10,
    },
    {
        title: 'Toyuq şnitzel (ev versiyası)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '3 nazik dilim' },
                { name: 'yumurta', amount: '1 ədəd' },
                { name: 'un', amount: '3 x.q.' },
                { name: 'çörək qırıntısı', amount: '3 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq döyülür, una, yumurtaya və çörək qırıntılarına batırılır və qızardılır.',
        timeMinutes: 20,
    },
    {
        title: 'Manqalüstü toyuq tavada',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'toyuq bud filesi', amount: '300g' },
                { name: 'manqal ədviyyatı', amount: '1 x.q.' },
                { name: 'soğan suyu', amount: '2 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq ədviyyat və soğan suyunda qarışdırılıb 15 dəqiqə qızardılır.',
        timeMinutes: 20,
    },
    {
        title: 'Ətli yarpaq dolması (mini porsiya)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'üzüm yarpağı', amount: '15 ədəd' },
                { name: 'qiymə', amount: '180g' },
                { name: 'düyü', amount: '2 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'İçlik hazırlanır, yarpaqlara bükülür və 35 dəqiqə bişirilir.',
        timeMinutes: 50,
    },
    {
        title: 'Balıq qovurma (sadə üsul)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'balıq filesi', amount: '300g' },
                { name: 'limon suyu', amount: '1 x.q.' },
                { name: 'un', amount: '2 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Balıq duzlanır, una batırılır və yağda qızardılır.',
        timeMinutes: 15,
    },
    {
        title: 'Spagetti bolonez (tez resept)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'spagetti', amount: '250g' },
                { name: 'qiymə', amount: '250g' },
                { name: 'pomidor sousu', amount: '150ml' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qiymə qovrulur, sous əlavə edilir. Spagetti ilə qarışdırılır.',
        timeMinutes: 25,
    },
    {
        title: 'Qiyməli kartof püresi',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'kartof', amount: '4 ədəd' },
                { name: 'qiymə', amount: '250g' },
                { name: 'kərə yağı', amount: '20g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kartof püresi hazırlanır. Qiymə qovrularaq üzərinə qoyulur.',
        timeMinutes: 35,
    },
    {
        title: 'Toyuqlu düyü sıyığı',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'düyü', amount: '1 stəkan' },
                { name: 'toyuq', amount: '150g' },
                { name: 'kərə yağı', amount: '15g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq bişirilir. Düyü az su ilə yumşaldılır və yağa qatılır.',
        timeMinutes: 30,
    },
    {
        title: 'Kabablı düyü (tava üsulu)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'qiymə', amount: '250g' },
                { name: 'düyü', amount: '1.5 stəkan' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qiymə kabab kimi qızardılır. Düyü ayrıca hazırlanır və birlikdə servis edilir.',
        timeMinutes: 40,
    },
    {
        title: 'Toyuqlu lavaş pizza',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'lavaş', amount: '1 böyük' },
                { name: 'toyuq', amount: '150g' },
                { name: 'pendir', amount: '100g' },
                { name: 'pomidor sousu', amount: '2 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Lavaşın üzərinə sous, toyuq və pendir qoyulur. Sobada 8 dəqiqə bişirilir.',
        timeMinutes: 12,
    },
    {
        title: 'Kartof ilə toyuq sobada (klassik ev yeməyi)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'kartof', amount: '4 ədəd' },
                { name: 'toyuq budları', amount: '4 ədəd' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kartof və soğan doğranır. Toyuqla birlikdə ədviyyatlanıb sobada 50 dəqiqə bişirilir.',
        timeMinutes: 60,
    },
    {
        title: 'Toyuqlu qarğıdalı qovurma',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '250g' },
                { name: 'qarğıdalı konservi', amount: '1/2 banka' },
                { name: 'bibər', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Qarğıdalı və bibər əlavə edilir. 10 dəqiqə bişirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Tərəvəzli noxud plovu',
        type: 'main',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'düyü', amount: '2 stəkan' },
                { name: 'noğud', amount: '1 stəkan' },
                { name: 'yerkökü', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Düyü dəmlənir. Noğud və yerkökü qovrulub düyüyə qatılır.',
        timeMinutes: 50,
    },
    {
        title: 'Pomidor sousunda küftə',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3–4 nəfərlik',
            items: [
                { name: 'qiymə', amount: '400g' },
                { name: 'pomidor sousu', amount: '200ml' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Küftələr hazırlanır və qovrulur. Sous əlavə edilərək 15 dəqiqə bişirilir.',
        timeMinutes: 30,
    },
    {
        title: 'Qaymaqlı balıq file',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'balıq filesi', amount: '300g' },
                { name: 'qaymaq', amount: '150ml' },
                { name: 'limon suyu', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Balıq yüngül qızardılır. Qaymaq və limon suyu əlavə edilərək 7 dəqiqə bişirilir.',
        timeMinutes: 15,
    },
    {
        title: 'Toyuqlu düyü pilavı (mini versiya)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'düyü', amount: '1 stəkan' },
                { name: 'toyuq', amount: '150g' },
                { name: 'kərə yağı', amount: '20g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Düyü dəmlənir. Toyuq qovrulur. Birlikdə servis edilir.',
        timeMinutes: 30,
    },
    {
        title: 'Makaronlu toyuq salatı (isti yemək kimi)',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'makaron', amount: '200g' },
                { name: 'toyuq filesi', amount: '200g' },
                { name: 'yerkökü', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Makaron qaynadılır. Toyuq və yerkökü qovrulub qarışdırılır.',
        timeMinutes: 25,
    },
    {
        title: 'Kartoflu püreli toyuq kotleti',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'qiymə (toyuq)', amount: '300g' },
                { name: 'kartof', amount: '4 ədəd' },
                { name: 'kərə yağı', amount: '20g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kotlet qızardılır. Kartof püresi hazırlanır. Birlikdə servis edilir.',
        timeMinutes: 35,
    },
    {
        title: 'Toyuq tərəvəz sotəsi',
        type: 'main',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq', amount: '250g' },
                { name: 'bibər', amount: '1 ədəd' },
                { name: 'kabak', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq və tərəvəzlər birlikdə qovrulur və 12 dəqiqə bişirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Fıstıqlı krem souslu makaron',
        type: 'main',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'makaron', amount: '200g' },
                { name: 'qaymaq', amount: '150ml' },
                { name: 'fıstıq pastası', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Makaron qaynadılır. Sous hazırlanır və makaronla birləşdirilir.',
        timeMinutes: 15,
    },
    {
        title: 'Payız salatı (yerkökü + alma)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'yerkökü', amount: '1 böyük' },
                { name: 'alma', amount: '1 ədəd' },
                { name: 'zeytun yağı', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Yerkökü və alma sürtgəcdən keçirilir. Zeytun yağı və çimdik duz əlavə olunub qarışdırılır.',
        timeMinutes: 5,
    },
    {
        title: 'Kələm salatı (klassik)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'ağ kələm', amount: '200g' },
                { name: 'yerkökü', amount: '1 ədəd' },
                { name: 'sirkə', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kələm və yerkökü nazik doğranır. Sirkə, duz və yağ ilə qarışdırılır.',
        timeMinutes: 7,
    },
    {
        title: 'Xiyar-pomidor salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'pomidor', amount: '2 ədəd' },
                { name: 'xiyar', amount: '2 ədəd' },
                { name: 'cəfəri', amount: '1 dəstə' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Bütün tərəvəzlər doğranır və duz, yağ ilə qarışdırılır.',
        timeMinutes: 5,
    },
    {
        title: 'Doritoslu toyuq salatı (restoran üslubu)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '150g' },
                { name: 'qarğıdalı', amount: '3 x.q.' },
                { name: 'doritos chips', amount: '1 ovuc' },
                { name: 'qatıq', amount: '2 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur və doğranır. Bütün məhsullar qatıqla qarışdırılır.',
        timeMinutes: 15,
    },
    {
        title: 'Avokadolu salat',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'avokado', amount: '1 ədəd' },
                { name: 'xiyar', amount: '1 ədəd' },
                { name: 'limon suyu', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Avokado və xiyar doğranır. Limon suyu və duz əlavə olunur.',
        timeMinutes: 5,
    },
    {
        title: 'Göbələkli isti salat',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'şampinyon', amount: '200g' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'kərə yağı', amount: '10g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Göbələk və soğan yağda qovrulur. İsti şəkildə servis edilir.',
        timeMinutes: 10,
    },
    {
        title: 'Pendirli yaşıl salat',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'yaşıl yarpaqlı qarışıq', amount: '1 boşqab' },
                { name: 'ağ pendir', amount: '50g' },
                { name: 'zeytun yağı', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Yarpaqlar doğranır, pendir xırdalanır və yağla qarışdırılır.',
        timeMinutes: 4,
    },
    {
        title: 'Kartof salatı (yumurtalı)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'kartof', amount: '3 ədəd' },
                { name: 'yumurta', amount: '2 ədəd' },
                { name: 'mayonez', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kartof və yumurta bişirilir, doğranır və mayonezlə qarışdırılır.',
        timeMinutes: 20,
    },
    {
        title: 'Qırmızı kələm salatı (fit versiya)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'qırmızı kələm', amount: '150g' },
                { name: 'limon suyu', amount: '1 x.q.' },
                { name: 'zeytun yağı', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kələm doğranır və sousla qarışdırılır.',
        timeMinutes: 5,
    },
    {
        title: 'Kinoalı tərəvəz salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'kinoa', amount: '1/2 stəkan' },
                { name: 'xiyar', amount: '1 ədəd' },
                { name: 'pomidor', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kinoa bişirilir, tərəvəzlərlə qarışdırılır və duz-yağ əlavə olunur.',
        timeMinutes: 15,
    },
    {
        title: 'Toyuqlu sezar salatı (sadələşdirilmiş)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '150g' },
                { name: 'marul', amount: '1 bağlama' },
                { name: 'ağ pendir', amount: '30g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq qovrulur. Marul və pendirlə birlikdə qarışdırılır.',
        timeMinutes: 12,
    },
    {
        title: 'Təzə göyərti salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'cəfəri', amount: '1 dəstə' },
                { name: 'şüyüd', amount: '1/2 dəstə' },
                { name: 'yaşıl soğan', amount: '1 dəstə' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Bütün göyərtilər xırda doğranır və qarışdırılır.',
        timeMinutes: 5,
    },
    {
        title: 'Yapon kələm salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'ağ kələm', amount: '150g' },
                { name: 'soya sousu', amount: '1 x.q.' },
                { name: 'susam', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kələm incə doğranır. Soya sousu və susamla qarışdırılır.',
        timeMinutes: 5,
    },
    {
        title: 'Narlı yaşıl salat',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'marul', amount: '1 bağlama' },
                { name: 'nar dənələri', amount: '4 x.q.' },
                { name: 'zeytun yağı', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Marul doğranır, nar əlavə olunur və yağla qarışdırılır.',
        timeMinutes: 4,
    },
    {
        title: 'Kartoflu vineqret salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'kartof', amount: '2 ədəd' },
                { name: 'çığındır (bişmiş)', amount: '1 ədəd' },
                { name: 'turş xiyar', amount: '2 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Bütün məhsullar kub şəklində doğranır və qarışdırılır.',
        timeMinutes: 20,
    },
    {
        title: 'Qara lobya salatı (protein yüksək)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'qara lobya (bişmiş)', amount: '1 stəkan' },
                { name: 'qarğıdalı', amount: '2 x.q.' },
                { name: 'pomidor', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Hamısı doğranıb qarışdırılır. Limon suyu əlavə edilir.',
        timeMinutes: 7,
    },
    {
        title: 'Qızardılmış badımcan salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'badımcan', amount: '2 ədəd' },
                { name: 'pomidor', amount: '1 ədəd' },
                { name: 'sarımsaq', amount: '1 diş' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Badımcan qızardılır. Pomidor və sarımsaqla qarışdırılır.',
        timeMinutes: 15,
    },
    {
        title: 'Mimoza (sadə variant)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'kartof', amount: '2 ədəd' },
                { name: 'yumurta', amount: '2 ədəd' },
                { name: 'ağ pendir', amount: '40g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Məhsullar sürtgəcdən keçirilərək lay-lay düzülür.',
        timeMinutes: 20,
    },
    {
        title: 'Yerkökü + sarımsaq salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'yerkökü', amount: '2 ədəd' },
                { name: 'sarımsaq', amount: '1 diş' },
                { name: 'mayonez', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Yerkökü sürtgəcdən keçirilir. Sarımsaq və mayonezlə qarışdırılır.',
        timeMinutes: 5,
    },
    {
        title: 'Fesleğenli mozzarella salatı (Caprese-style)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'mozarella', amount: '100g' },
                { name: 'pomidor', amount: '1 böyük' },
                { name: 'fesleğen', amount: 'bir neçə yarpaq' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Pomidor və pendir doğranır. Fesleğen əlavə olunur.',
        timeMinutes: 5,
    },
    {
        title: 'Qırmızı lobya salatı (Meksika üslubu)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'qırmızı lobya (bişmiş)', amount: '1 stəkan' },
                { name: 'qarğıdalı', amount: '3 x.q.' },
                { name: 'yaşıl bibər', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Lobya, qarğıdalı və doğranmış bibər limon suyu ilə qarışdırılır.',
        timeMinutes: 7,
    },
    {
        title: 'Yoğurtlu xiyar salatı (cacık-stil)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'xiyar', amount: '2 ədəd' },
                { name: 'qatıq', amount: '4 x.q.' },
                { name: 'sarımsaq', amount: '1 diş' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Xiyar doğranır. Qatıq və sarımsaqlə qarışdırılır.',
        timeMinutes: 5,
    },
    {
        title: 'Krepli toyuq salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq', amount: '150g' },
                { name: 'yumurta', amount: '1 ədəd' },
                { name: 'qarğıdalı', amount: '2 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Yumurtadan krep hazırlanır, doğranır. Toyuqla qarışdırılır.',
        timeMinutes: 15,
    },
    {
        title: 'Çuğundur salatı (zeytun yağlı)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'çuğundur (bişmiş)', amount: '1 böyük' },
                { name: 'sarımsaq', amount: '1 diş' },
                { name: 'zeytun yağı', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Çuğundur sürtgəcdən keçirilir, sarımsaq və yağ əlavə olunur.',
        timeMinutes: 10,
    },
    {
        title: 'Kök + qoz salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'yerkökü', amount: '2 ədəd' },
                { name: 'qoz ləpəsi', amount: '2 x.q.' },
                { name: 'mayonez və ya qatıq', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kök sürtgəcdən keçirilir, qoz və sous əlavə olunur.',
        timeMinutes: 5,
    },
    {
        title: 'Paxlalı yaşıl salat',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'yaşıl lobya (bişmiş)', amount: '1 stəkan' },
                { name: 'pomidor', amount: '1 ədəd' },
                { name: 'limon suyu', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Bütün məhsullar doğranır və qarışdırılır.',
        timeMinutes: 10,
    },
    {
        title: 'Göyərti + yumurta salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'yumurta', amount: '2 ədəd' },
                { name: 'şüyüd', amount: '1 dəstə' },
                { name: 'cəfəri', amount: '1 dəstə' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Yumurta bişirilir, göyərti ilə birlikdə doğranır.',
        timeMinutes: 8,
    },
    {
        title: 'Tay kokoslu kələm salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'ağ kələm', amount: '150g' },
                { name: 'limon otu və ya limon suyu', amount: '1 ç.q.' },
                { name: 'kokos yongası', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kələm incə doğranır, kokos və limon ilə qarışdırılır.',
        timeMinutes: 6,
    },
    {
        title: 'Qarışıq tərəvəz salatı (fit)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'xiyar', amount: '1 ədəd' },
                { name: 'pomidor', amount: '1 ədəd' },
                { name: 'kök', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Tərəvəzlər doğranır və qarışdırılır.',
        timeMinutes: 5,
    },
    {
        title: 'Zeytunlu mediterran salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'qara zeytun', amount: '5-6 ədəd' },
                { name: 'pomidor', amount: '2 ədəd' },
                { name: 'feta pendiri', amount: '40g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Bütün məhsullar doğranır. Üzərinə zeytun yağı tökülür.',
        timeMinutes: 6,
    },
    {
        title: 'Alma + kök salatı (bal souslu)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'alma', amount: '1 ədəd' },
                { name: 'yerkökü', amount: '1 böyük' },
                { name: 'bal', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Alma və kök sürtgəcdən keçirilir, bal ilə qarışdırılır.',
        timeMinutes: 5,
    },
    {
        title: 'Çuğundur + qatıq salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'çuğundur (bişmiş)', amount: '1 ədəd' },
                { name: 'qatıq', amount: '3 x.q.' },
                { name: 'sarımsaq', amount: '1 diş' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Çuğundur sürtgəcdən keçirilir, qatıq və sarımsaqlə qarışdırılır.',
        timeMinutes: 8,
    },
    {
        title: 'Yaşıl noxudlu salat',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'yaşıl noxud (konserv)', amount: '5 x.q.' },
                { name: 'kartof (bişmiş)', amount: '1 ədəd' },
                { name: 'yerkökü (bişmiş)', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Hamısı kub doğranıb qarışdırılır.',
        timeMinutes: 10,
    },
    {
        title: 'Pendirli pomidor salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'pomidor', amount: '2 ədəd' },
                { name: 'ağ pendir', amount: '50g' },
                { name: 'zeytun yağı', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Pomidor doğranır. Pendir xırdalanıb üzərinə əlavə edilir.',
        timeMinutes: 4,
    },
    {
        title: 'Ətlik kələm salatı (proteinli)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'ağ kələm', amount: '150g' },
                { name: 'qiymə (qovrulmuş)', amount: '120g' },
                { name: 'limon suyu', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kələm doğranır. Qovrulmuş qiymə əlavə olunur.',
        timeMinutes: 12,
    },
    {
        title: 'Kuskuslu tərəvəz salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'kuskus', amount: '1/2 stəkan' },
                { name: 'xiyar', amount: '1 ədəd' },
                { name: 'qarğıdalı', amount: '2 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kuskus isti su ilə şişdirilir. Tərəvəzlərlə qarışdırılır.',
        timeMinutes: 10,
    },
    {
        title: 'Lobyalı acılı salat',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'ağ lobya (bişmiş)', amount: '1 stəkan' },
                { name: 'acı bibər', amount: '1 ədəd' },
                { name: 'soğan', amount: '1/2 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Soğan və bibər xırda doğranır. Lobya ilə qarışdırılır.',
        timeMinutes: 7,
    },
    {
        title: 'Qaymaqlı göbələk salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'göbələk', amount: '150g' },
                { name: 'qaymaq', amount: '1.5 x.q.' },
                { name: 'kərə yağı', amount: '10g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Göbələk qovrulur və qaymaqla qarışdırılır.',
        timeMinutes: 10,
    },
    {
        title: 'Qarğıdalılı kələm salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'ağ kələm', amount: '200g' },
                { name: 'qarğıdalı', amount: '3 x.q.' },
                { name: 'mayonez', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kələm incə doğranır, qarğıdalı və mayonezlə qarışdırılır.',
        timeMinutes: 5,
    },
    {
        title: 'Narıncı vitamin salatı (kök + portağal)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'portağal', amount: '1 ədəd' },
                { name: 'yerkökü', amount: '1 ədəd' },
                { name: 'bal', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Portağal doğranır. Kök sürtgəcdən keçirilir. Bal ilə qarışdırılır.',
        timeMinutes: 6,
    },
    {
        title: 'Paytaxt salatı (Azərbaycan üslubu)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'kartof', amount: '3 ədəd' },
                { name: 'yerkökü', amount: '2 ədəd' },
                { name: 'yumurta', amount: '3 ədəd' },
                { name: 'toyuq və ya kolbasa', amount: '150g' },
                { name: 'yaşıl noxud', amount: '4 x.q.' },
                { name: 'turş xiyar', amount: '2 ədəd' },
                { name: 'mayonez', amount: '2 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Bişmiş kartof, yerkökü və yumurta doğranır. Bütün məhsullar mayonezlə qarışdırılır.',
        timeMinutes: 25,
    },
    {
        title: 'Nar salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'nar dənələri', amount: '1 stəkan' },
                { name: 'xiyar', amount: '2 ədəd' },
                { name: 'cəfəri', amount: '1 dəstə' },
                { name: 'zeytun yağı', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Xiyar və göyərti doğranır. Nar əlavə edilir və yağla qarışdırılır.',
        timeMinutes: 5,
    },
    {
        title: 'Badımcan salatı (qızardılmış)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'badımcan', amount: '2 ədəd' },
                { name: 'pomidor', amount: '1 ədəd' },
                { name: 'sarımsaq', amount: '1 diş' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Badımcan qızardılır, pomidor və sarımsaqla qarışdırılır.',
        timeMinutes: 15,
    },
    {
        title: 'Qozlu çuğundur salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'çuğundur (bişmiş)', amount: '1 ədəd' },
                { name: 'qoz', amount: '2 x.q.' },
                { name: 'sarımsaq', amount: '1 diş' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Çuğundur sürtgəcdən keçirilir və qoz-sarımsaq ilə qarışdırılır.',
        timeMinutes: 10,
    },
    {
        title: 'Toyuqlu nar salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq filesi', amount: '150g' },
                { name: 'nar', amount: '1/2 stəkan' },
                { name: 'mayonez', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq bişirilir və doğranır, nar və mayonezlə qarışdırılır.',
        timeMinutes: 20,
    },
    {
        title: 'Çoban salatı (Azərbaycan kənd salatı)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2–3 nəfərlik',
            items: [
                { name: 'pomidor', amount: '2 ədəd' },
                { name: 'xiyar', amount: '2 ədəd' },
                { name: 'soğan', amount: '1/2 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Bütün tərəvəzlər iri doğranır və qarışdırılır.',
        timeMinutes: 5,
    },
    {
        title: 'Kükü salatı (göyərti + yumurta)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'göyərti qarışığı', amount: '2 dəstə' },
                { name: 'yumurta', amount: '2 ədəd' },
                { name: 'qatıq', amount: '2 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Yumurta bişirilir və göyərti ilə qarışdırılır.',
        timeMinutes: 12,
    },
    {
        title: 'Sirkəli kələm turşusu salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'ağ kələm', amount: '200g' },
                { name: 'sirkə', amount: '1 x.q.' },
                { name: 'kök', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kələm və kök doğranır, sirkə ilə qarışdırılır.',
        timeMinutes: 8,
    },
    {
        title: 'Pomidor + soğan “Şirvan salatı”',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'pomidor', amount: '2 ədəd' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'sumaq', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Pomidor və soğan doğranır, sumaq əlavə edilir.',
        timeMinutes: 4,
    },
    {
        title: 'Göy kələm + nar salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'qırmızı kələm', amount: '200g' },
                { name: 'nar', amount: '1/2 stəkan' },
                { name: 'limon suyu', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kələm incə doğranır, nar əlavə edilir və limon suyu tökülür.',
        timeMinutes: 7,
    },
    {
        title: 'Göyərti + paxla salatı (yaz mövsümü)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'yaşıl paxla', amount: '1 stəkan' },
                { name: 'şüyüd', amount: '1 dəstə' },
                { name: 'cəfəri', amount: '1 dəstə' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Paxla bişirilir və göyərti ilə qarışdırılır.',
        timeMinutes: 15,
    },
    {
        title: 'Pomidor + pendir “Qonaq salatı”',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'pomidor', amount: '2 ədəd' },
                { name: 'Ağ pendir', amount: '50g' },
                { name: 'zeytun yağı', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Pomidor doğranır, pendir xırdalanır və qarışdırılır.',
        timeMinutes: 4,
    },
    {
        title: 'Qarabağ salatı (klassik qarışıq göyərti)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'cəfəri', amount: '1 dəstə' },
                { name: 'şüyüd', amount: '1 dəstə' },
                { name: 'yaşıl soğan', amount: '1 dəstə' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Göyərtilər xırda doğranıb qarışdırılır.',
        timeMinutes: 5,
    },
    {
        title: 'Badımcan + pomidor “Qovurma salatı”',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'badımcan', amount: '2 ədəd' },
                { name: 'pomidor', amount: '2 ədəd' },
                { name: 'kərə yağı', amount: '10g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Badımcan qızardılır, pomidor qovrulur və birləşdirilir.',
        timeMinutes: 15,
    },
    {
        title: 'Kələm + kök “Şəki salatı”',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'ağ kələm', amount: '200g' },
                { name: 'yerkökü', amount: '1 ədəd' },
                { name: 'mayonez', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kələm incə doğranır, kök sürtgəcdən keçirilir.',
        timeMinutes: 6,
    },
    {
        title: 'Pomidor + xiyar “Ailə salatı”',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'xiyar', amount: '2 ədəd' },
                { name: 'pomidor', amount: '2 ədəd' },
                { name: 'limon suyu', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Tərəvəzlər doğranır, duz və limon əlavə olunur.',
        timeMinutes: 5,
    },
    {
        title: 'Kələm + nar + cəfəri festiv salatı',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'ağ kələm', amount: '200g' },
                { name: 'nar', amount: '1/2 stəkan' },
                { name: 'cəfəri', amount: '1 dəstə' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Bütün məhsullar doğranır və qarışdırılır.',
        timeMinutes: 7,
    },
    {
        title: 'Qozlu kök salatı (klassik AZ variantı)',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'kök', amount: '2 ədəd' },
                { name: 'qoz', amount: '2 x.q.' },
                { name: 'mayonez və ya qatıq', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kök sürtgəcdən keçirilir və qoz ilə qarışdırılır.',
        timeMinutes: 5,
    },
    {
        title: 'Pomidor + göyərti “Yay salatı”',
        type: 'salad',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'pomidor', amount: '2 ədəd' },
                { name: 'cəfəri', amount: '1/2 dəstə' },
                { name: 'şüyüd', amount: '1/2 dəstə' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Tərəvəzlər doğranır, zeytun yağı ilə qarışdırılır.',
        timeMinutes: 4,
    },
    {
        title: 'Düşbərə',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'düşbərə xəmir', amount: '200g' },
                { name: 'qiymə', amount: '100g' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qiymədən xırda içlik hazırlanır, xəmir kəsilib bükülür. Qaynar suda bişirilir.',
        timeMinutes: 35,
    },
    {
        title: 'Əriştəli şorba',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'əriştə', amount: '1 stəkan' },
                { name: 'kartof', amount: '1 ədəd' },
                { name: 'yerkökü', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Tərəvəzlər bişirilir, əriştə əlavə olunur və yumşalana qədər qaynadılır.',
        timeMinutes: 20,
    },
    {
        title: 'Toyuq şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq', amount: '150g' },
                { name: 'kartof', amount: '1 ədəd' },
                { name: 'şehriye', amount: '2 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq bişirilir, tərəvəzlər əlavə olunur. Sonda əriştə tökülür.',
        timeMinutes: 30,
    },
    {
        title: 'Mərci şorbası (qırmızı)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'qırmızı mərci', amount: '1 stəkan' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'kərə yağı', amount: '10g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Mərci bişirilir, blenderdən keçirilir və yağla qovrulmuş soğan əlavə olunur.',
        timeMinutes: 25,
    },
    {
        title: 'Dovğa',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '5 nəfərlik',
            items: [
                { name: 'qatıq', amount: '1L' },
                { name: 'düyü', amount: '2 x.q.' },
                { name: 'ismadöyün, keşniş, şüyüd', amount: '1 dəstə qarışıq' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qatıq su və yumurta ilə qarışdırılır, göyərti və düyü əlavə edilərək bişirilir.',
        timeMinutes: 40,
    },
    {
        title: 'Piti şorbası (sadə versiya)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '1-2 nəfərlik',
            items: [
                { name: 'quzu əti', amount: '150g' },
                { name: 'noğud', amount: '2 x.q.' },
                { name: 'kartof', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ət və noğud bişirilir, sonda kartof əlavə olunur.',
        timeMinutes: 60,
    },
    {
        title: 'Yarpızlı kartof şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'kartof', amount: '2 ədəd' },
                { name: 'yarpız', amount: '1 ç.q.' },
                { name: 'kərə yağı', amount: '10g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kartof bişirilir, püre edilir və yarpız əlavə olunur.',
        timeMinutes: 20,
    },
    {
        title: 'Yoğurtlu xiyar şorbası (soyuq)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'qatıq', amount: '500ml' },
                { name: 'xiyar', amount: '2 ədəd' },
                { name: 'nanə', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qatıq sulandırılır, doğranmış xiyar və nanə əlavə edilir. Soyuq servis olunur.',
        timeMinutes: 5,
    },
    {
        title: 'Toyuq əriştəli şorba',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'toyuq', amount: '200g' },
                { name: 'əriştə', amount: '1 stəkan' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq bişirilir, doğranır və əriştə ilə birlikdə qaynadılır.',
        timeMinutes: 25,
    },
    {
        title: 'Sulu köftə şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'qiymə', amount: '150g' },
                { name: 'düyü', amount: '1 x.q.' },
                { name: 'kartof', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Küftələr hazırlanır və suya atılır, tərəvəzlə birlikdə bişirilir.',
        timeMinutes: 35,
    },
    {
        title: 'Alma şorbası (şirin-turş)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'alma', amount: '2 ədəd' },
                { name: 'kərə yağı', amount: '10g' },
                { name: 'şəkər və duz', amount: 'zövqə görə' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Alma bişirilir və blenderdən keçirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Balqabaq şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'balqabaq', amount: '300g' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'krema', amount: '50ml' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Balqabaq və soğan bişirilir, blenderdən keçirilir və krema əlavə olunur.',
        timeMinutes: 30,
    },
    {
        title: 'Pomidor şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'pomidor', amount: '3 ədəd' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'kərə yağı', amount: '10g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Pomidorlar bişirilir, blenderdən keçirilir və soğanla qaynadılır.',
        timeMinutes: 20,
    },
    {
        title: 'Noxud şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'noğud', amount: '1 stəkan' },
                { name: 'kartof', amount: '1 ədəd' },
                { name: 'zirə', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Noxud bişirilir, kartof əlavə olunur və zirə ilə dadlandırılır.',
        timeMinutes: 45,
    },
    {
        title: 'Tarhana şorbası (sadə versiya)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'tarhana qarışığı', amount: '2 x.q.' },
                { name: 'su və ya bulyon', amount: '4 stəkan' },
                { name: 'kərə yağı', amount: '10g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Tarhana suda açılır və qarışdıraraq qaynadılır.',
        timeMinutes: 15,
    },
    {
        title: 'Köksüz dovğa (asan üsul)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'qatıq', amount: '700ml' },
                { name: 'kuru nanə', amount: '1 ç.q.' },
                { name: 'düyü', amount: '2 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qatıq su ilə açılır, düyü və nanə əlavə edilir və bişirilir.',
        timeMinutes: 25,
    },
    {
        title: 'Lobya şorbası (sadə üsul)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'ağ lobya', amount: '1 stəkan' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'pomidor sousu', amount: '2 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Lobya bişirilir, soğan qovrulur, sous əlavə olunur və qaynadılır.',
        timeMinutes: 40,
    },
    {
        title: 'Göbələk şorbası (krema ilə)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'şampinyon', amount: '200g' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'krema', amount: '50ml' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Göbələk və soğan qovrulur, su əlavə edilərək qaynadılır, sonda krema qatılır.',
        timeMinutes: 25,
    },
    {
        title: 'Kabaçki şorbası (zucchini soup)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'kabak', amount: '2 ədəd' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'kərə yağı', amount: '10g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kabak və soğan bişirilir, blenderdən keçirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Kərəviz şorbası (detoks)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '2-3 nəfərlik',
            items: [
                { name: 'kərəviz sapı', amount: '2 ədəd' },
                { name: 'kartof', amount: '1 ədəd' },
                { name: 'soğan', amount: '1/2 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Bütün tərəvəzlər bişirilir, blenderdən keçirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Toyuq bulyonu',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'toyuq budu və ya filesi', amount: '300g' },
                { name: 'su', amount: '1L' },
                { name: 'duz', amount: 'zövqə görə' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq uzun müddət qaynadılır, bulyon süzülür.',
        timeMinutes: 45,
    },
    {
        title: 'Şehriyəli tərəvəz şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'şehriye', amount: '2 x.q.' },
                { name: 'kartof', amount: '1 ədəd' },
                { name: 'yerkökü', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Tərəvəzlər bişirilir, sonra şehriye əlavə olunur.',
        timeMinutes: 20,
    },
    {
        title: 'Ət bulyonu (quzu və ya mal əti)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '4-5 nəfərlik',
            items: [
                { name: 'sümük və ətli parçalar', amount: '300g' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'duz', amount: 'zövqə görə' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ət və sümüklər uzun müddət qaynadılır və süzülür.',
        timeMinutes: 90,
    },
    {
        title: 'Kartof püresi şorbası (cream soup)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'kartof', amount: '3 ədəd' },
                { name: 'kərə yağı', amount: '15g' },
                { name: 'süd və ya krema', amount: '50ml' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kartof bişirilir, blenderdən keçirilir və süd əlavə olunur.',
        timeMinutes: 25,
    },
    {
        title: 'Soğan şorbası (French-style sadələşdirilmiş)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'soğan', amount: '2 ədəd' },
                { name: 'kərə yağı', amount: '10g' },
                { name: 'un', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Soğan çox yavaş qovrulur, un əlavə olunur və su ilə açılır.',
        timeMinutes: 30,
    },
    {
        title: 'Köftəli şehriye şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'kiçik küftələr', amount: '150g' },
                { name: 'şehriye', amount: '2 x.q.' },
                { name: 'soğan suyu', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Küftələr qaynar suya əlavə edilir, sonra şehriye tökülür.',
        timeMinutes: 25,
    },
    {
        title: 'Ədviyyatlı pomidor şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'pomidor', amount: '4 ədəd' },
                { name: 'bibər', amount: '1 ədəd' },
                { name: 'kərə yağı', amount: '10g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Pomidor və bibər bişirilir, blenderdən keçirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Balqabaqlı krem şorbası (şirin notlu)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'balqabaq', amount: '300g' },
                { name: 'süd və ya krema', amount: '50ml' },
                { name: 'muskat', amount: '1 çimdik' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Bişmiş balqabaq blenderdən keçirilir və ədviyyat əlavə olunur.',
        timeMinutes: 25,
    },
    {
        title: 'Şirvana məxsus “Şorba” (kənd üsulu)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3-4 nəfərlik',
            items: [
                { name: 'quzu əti', amount: '200g' },
                { name: 'kartof', amount: '1 ədəd' },
                { name: 'düyü', amount: '1 x.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ət bişirilir, kartof və düyü əlavə olunur.',
        timeMinutes: 45,
    },
    {
        title: 'Makaronlu tomat şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'balaca makaron', amount: '1/2 stəkan' },
                { name: 'pomidor sousu', amount: '3 x.q.' },
                { name: 'soğan', amount: '1/2 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Soğan qovrulur, sous əlavə olunur və makaronla qaynadılır.',
        timeMinutes: 20,
    },
    {
        title: 'Kərəviz kökü şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '2-3 nəfərlik',
            items: [
                { name: 'kərəviz kökü', amount: '150g' },
                { name: 'kartof', amount: '1 ədəd' },
                { name: 'yağ', amount: '10g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Hamısı bişirilir və blenderdən keçirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Yumurtalı un şorbası (sadə ev şorbası)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'un', amount: '1 x.q.' },
                { name: 'yumurta', amount: '1 ədəd' },
                { name: 'kərə yağı', amount: '10g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Un yağda qovrulur, yumurta əlavə edilir və su ilə açılır.',
        timeMinutes: 10,
    },
    {
        title: 'Miş-miş şorbası (Azərbaycan bölgə yeməyi)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'quru meyvə qarışığı', amount: '1 stəkan' },
                { name: 'düyü', amount: '1 x.q.' },
                { name: 'şəkər', amount: 'zövqə görə' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Quru meyvələr qaynadılır və düyü əlavə olunur.',
        timeMinutes: 35,
    },
    {
        title: 'İspanaqlı şorba',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'ispanaq', amount: '1 bağlama' },
                { name: 'kartof', amount: '1 ədəd' },
                { name: 'soğan', amount: '1/2 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Tərəvəzlər bişirilir və blenderdən keçirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Balıq şorbası (sadə)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3-4 nəfərlik',
            items: [
                { name: 'balıq filesi', amount: '200g' },
                { name: 'kartof', amount: '1 ədəd' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Balıq və tərəvəzlər birlikdə qaynadılır.',
        timeMinutes: 25,
    },
    {
        title: 'Mərcimək + düyü şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'qırmızı mərci', amount: '1 stəkan' },
                { name: 'düyü', amount: '1 x.q.' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Mərci və düyü birlikdə bişirilir, blenderdən keçirilir.',
        timeMinutes: 25,
    },
    {
        title: 'Kuskus şorbası (Türk tərzi)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'kuskus makaronu', amount: '1 stəkan' },
                { name: 'pomidor sousu', amount: '1 x.q.' },
                { name: 'kərə yağı', amount: '10g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kuskus qaynadılır, sonda sous və yağ əlavə edilir.',
        timeMinutes: 15,
    },
    {
        title: 'Nərgiz şorbası (yumurtalı südlü)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'süd', amount: '300ml' },
                { name: 'yumurta', amount: '1 ədəd' },
                { name: 'un', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Un qovrulur, südlə açılır, yumurta əlavə edilir və qaynadılır.',
        timeMinutes: 12,
    },
    {
        title: 'Qatıqlı düyü şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'qatıq', amount: '400ml' },
                { name: 'düyü', amount: '1 x.q.' },
                { name: 'yumurta', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Qatıq yumurta ilə çalınır, düyü əlavə olunur və bişirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Şüyüdlü kartof şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '2-3 nəfərlik',
            items: [
                { name: 'kartof', amount: '2 ədəd' },
                { name: 'şüyüd', amount: '1 dəstə' },
                { name: 'kərə yağı', amount: '10g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Kartoflar bişirilir, şüyüd və yağ əlavə olunur.',
        timeMinutes: 18,
    },
    {
        title: 'Tərəvəzli toyuq bulyonu',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '4 nəfərlik',
            items: [
                { name: 'toyuq', amount: '200g' },
                { name: 'yerkökü', amount: '1 ədəd' },
                { name: 'kərəviz sapı', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq bişirilir, tərəvəzlər doğranıb əlavə edilir.',
        timeMinutes: 30,
    },
    {
        title: 'Kələm şorbası (dietik)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'ağ kələm', amount: '200g' },
                { name: 'yerkökü', amount: '1 ədəd' },
                { name: 'soğan', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Hamısı birlikdə bişirilir, istəyə görə blenderdən keçirilə bilər.',
        timeMinutes: 25,
    },
    {
        title: 'Sadə noxud püresi şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'noxud (bişmiş)', amount: '1 stəkan' },
                { name: 'soğan', amount: '1 ədəd' },
                { name: 'zərdəçal', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Noxud bişirilir və blenderdən keçirilir, ədviyyat əlavə olunur.',
        timeMinutes: 35,
    },
    {
        title: 'Kremli ispanaq şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '2-3 nəfərlik',
            items: [
                { name: 'ispanaq', amount: '150g' },
                { name: 'krema', amount: '50ml' },
                { name: 'soğan', amount: '1/2 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Ispanaq və soğan bişirilir, krem əlavə edilərək blenderdən keçirilir.',
        timeMinutes: 20,
    },
    {
        title: 'Qarabaşaq şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'qarabaşaq', amount: '1/2 stəkan' },
                { name: 'kartof', amount: '1 ədəd' },
                { name: 'yerkökü', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Tərəvəzlər bişirilir, qarabaşaq əlavə olunur.',
        timeMinutes: 25,
    },
    {
        title: 'Sarımsaq souslu pomidor şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '2 nəfərlik',
            items: [
                { name: 'pomidor', amount: '3 ədəd' },
                { name: 'sarımsaq', amount: '2 diş' },
                { name: 'kərə yağı', amount: '5g' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Pomidor bişirilir və sarımsaq əlavə olunaraq blenderdən keçirilir.',
        timeMinutes: 18,
    },
    {
        title: 'Kuskuslu tərəvəz şorbası',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'kuskus', amount: '3 x.q.' },
                { name: 'kartof', amount: '1 ədəd' },
                { name: 'yerkökü', amount: '1 ədəd' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Tərəvəzlər bişirilir, kuskus əlavə olunur.',
        timeMinutes: 20,
    },
    {
        title: 'Zəncəfilli toyuq şorbası (immunitet)',
        type: 'soup',
        image: null,
        ingredients: {
            servis: '3 nəfərlik',
            items: [
                { name: 'toyuq', amount: '150g' },
                { name: 'zəncəfil', amount: '1 ç.q.' },
                { name: 'limon suyu', amount: '1 ç.q.' },
            ],
        } as Prisma.InputJsonValue,
        steps:
            'Toyuq bişirilir, zəncəfil və limon suyu əlavə olunur.',
        timeMinutes: 25,
    },
];

async function upsertDefaultUser() {
    const password = process.env.SEED_DEFAULT_PASSWORD ?? 'Menugram!23';
    const passwordHash = await bcrypt.hash(password, 12);

    return prisma.user.upsert({
        where: { email: 'demo@menugram.dev' },
        update: { passwordHash },
        create: {
            name: 'Demo',
            surname: 'Chef',
            email: 'demo@menugram.dev',
            passwordHash,
        },
    });
}

async function seedRecipes() {
    await prisma.history.deleteMany();
    await prisma.recipe.deleteMany();

    if (!recipeSeeds.length) {
        return;
    }

    await prisma.recipe.createMany({ data: recipeSeeds });
}

async function purgeRefreshTokens() {
    await prisma.refreshToken.deleteMany();
}

async function main() {
    await purgeRefreshTokens();
    await upsertDefaultUser();
    await seedRecipes();
}

main()
    .then(async () => {
        await prisma.$disconnect();
        process.stdout.write('Database seeded successfully.\n');
    })
    .catch(async (error: unknown) => {
        await prisma.$disconnect();
        process.stderr.write(`Seeding failed: ${(error as Error).message}\n`);
        process.exit(1);
    });

