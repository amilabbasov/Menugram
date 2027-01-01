import type { RecipeType } from './recipes';

export const languages = ['az', 'en', 'ru'] as const;
export type Language = (typeof languages)[number];

/** Each language in its own name, so it can be found whatever the current one is. */
export const languageNames: Record<Language, string> = {
  az: 'Azərbaycanca',
  en: 'English',
  ru: 'Русский',
};

const az = {
  today: 'Bu gün',
  yesterday: 'Dünən',
  recipes: 'Reseptlər',
  history: 'Tarixçə',
  settings: 'Ayarlar',

  whatToCook: 'Bu gün nə bişirək?',
  change: 'Dəyiş',
  changeAll: 'Hamısını dəyiş',

  types: { main: 'Əsas yemək', soup: 'Şorba', salad: 'Salat' } as Record<RecipeType, string>,
  filters: { all: 'Hamısı', main: 'Əsas', soup: 'Şorba', salad: 'Salat' },
  /** Cuisines missing here are not shown. */
  cuisines: {
    azerbaijani: 'Azərbaycan',
    georgian: 'Gürcüstan',
    'north-caucasian': 'Şimali Qafqaz',
  } as Record<string, string>,
  summary: (minutes: number, servings: string) => `${minutes} dəq · ${servings} nəfərlik`,

  searchRecipes: 'Resept axtar',
  noRecipes: 'Uyğun resept tapılmadı.',
  haveAll: 'Hamısı var',
  missing: 'Çatmır',

  pantry: 'Evdə nə var?',
  pantryHint: 'Ərzaqları seç, uyğun reseptləri gör',
  pantryCount: (count: number) => `${count} ərzaq seçilib`,
  pantryStaples: 'Duz, istiot və su onsuz da var sayılır.',
  searchIngredients: 'Ərzaq axtar',
  noIngredients: 'Belə ərzaq tapılmadı.',
  clear: 'Təmizlə',
  close: 'Bağla',
  showRecipes: 'Reseptləri göstər',

  ingredients: 'Ərzaqlar',
  steps: 'Hazırlanması',
  cooked: 'Bişirdim',
  cookedToday: 'Bu gün bişirilib',
  recipeNotFound: 'Resept tapılmadı.',

  historyEmpty: 'Hələ heç nə yoxdur. Resepti açıb “Bişirdim” düyməsinə bas, burada görünəcək.',
  removeFromHistory: 'Tarixçədən sil',

  language: 'Dil',
  appearance: 'Görünüş',
  system: 'Sistem kimi',
  light: 'Açıq',
  dark: 'Tünd',

  shopping: 'Alış siyahısı',
  shoppingTab: 'Siyahı',
  addItem: 'Nə alaq?',
  shoppingEmpty: 'Siyahı boşdur. Yuxarıdan ərzaq seç və ya reseptdən əlavə et.',
  addTyped: 'Bunu siyahıya əlavə et',
  amount: 'Miqdar',
  less: 'Azalt',
  more: 'Artır',
  remove: 'Sil',
  removed: 'Silindi',
  undo: 'Geri qaytar',
  clearList: 'Siyahını təmizlə',
  onlyBought: 'Alınanlar',
  everything: 'Hamısı',
  cancel: 'Ləğv et',
  done: 'Hazırdır',
  share: 'Paylaş',
  addToList: 'Siyahıya at',
  addIngredients: 'Alış siyahısına əlavə et',
  onList: 'Siyahıdadır',
  anyTime: 'Vaxtım var',
  /** A time limit, such as 30 or 60 minutes. */
  upTo: (minutes: number) => `≤ ${minutes < 60 ? `${minutes} dəq` : '1 saat'}`,
  favorites: 'Sevimlilər',
  addFavorite: 'Sevimlilərə əlavə et',
  removeFavorite: 'Sevimlilərdən çıxar',
  hide: 'Bunu təklif etmə',
  unhide: 'Yenidən təklif et',

  months: [
    'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
    'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr',
  ],
};

export type Strings = typeof az;

const en: Strings = {
  today: 'Today',
  yesterday: 'Yesterday',
  recipes: 'Recipes',
  history: 'History',
  settings: 'Settings',

  whatToCook: 'What’s cooking today?',
  change: 'Change',
  changeAll: 'Change all',

  types: { main: 'Main dish', soup: 'Soup', salad: 'Salad' },
  filters: { all: 'All', main: 'Mains', soup: 'Soups', salad: 'Salads' },
  cuisines: {
    azerbaijani: 'Azerbaijan',
    georgian: 'Georgia',
    'north-caucasian': 'North Caucasus',
  },
  summary: (minutes, servings) => `${minutes} min · serves ${servings}`,

  searchRecipes: 'Search recipes',
  noRecipes: 'No matching recipes.',
  haveAll: 'You have everything',
  missing: 'Missing',

  pantry: 'What’s in your kitchen?',
  pantryHint: 'Pick ingredients to see what you can cook',
  pantryCount: (count) => `${count} selected`,
  pantryStaples: 'Salt, pepper and water are always counted as available.',
  searchIngredients: 'Search ingredients',
  noIngredients: 'No such ingredient.',
  clear: 'Clear',
  close: 'Close',
  showRecipes: 'Show recipes',

  ingredients: 'Ingredients',
  steps: 'Method',
  cooked: 'I cooked this',
  cookedToday: 'Cooked today',
  recipeNotFound: 'Recipe not found.',

  historyEmpty: 'Nothing here yet. Open a recipe and tap “I cooked this” to see it here.',
  removeFromHistory: 'Remove from history',

  language: 'Language',
  appearance: 'Appearance',
  system: 'Same as system',
  light: 'Light',
  dark: 'Dark',

  shopping: 'Shopping list',
  shoppingTab: 'List',
  addItem: 'Add an item',
  shoppingEmpty: 'The list is empty. Choose items above or add them from a recipe.',
  addTyped: 'Add this to the list',
  amount: 'Amount',
  less: 'Less',
  more: 'More',
  remove: 'Remove',
  removed: 'Removed',
  undo: 'Undo',
  clearList: 'Clear the list',
  onlyBought: 'Bought',
  everything: 'Everything',
  cancel: 'Cancel',
  done: 'Done',
  share: 'Share',
  addToList: 'Add to list',
  addIngredients: 'Add to shopping list',
  onList: 'On the list',
  anyTime: 'Any time',
  upTo: (minutes) => `≤ ${minutes < 60 ? `${minutes} min` : '1 hour'}`,
  favorites: 'Favorites',
  addFavorite: 'Add to favorites',
  removeFavorite: 'Remove from favorites',
  hide: 'Don’t suggest this',
  unhide: 'Suggest this again',

  months: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ],
};

const ru: Strings = {
  today: 'Сегодня',
  yesterday: 'Вчера',
  recipes: 'Рецепты',
  history: 'История',
  settings: 'Настройки',

  whatToCook: 'Что готовим сегодня?',
  change: 'Заменить',
  changeAll: 'Заменить всё',

  types: { main: 'Основное блюдо', soup: 'Суп', salad: 'Салат' },
  filters: { all: 'Все', main: 'Основные', soup: 'Супы', salad: 'Салаты' },
  cuisines: {
    azerbaijani: 'Азербайджан',
    georgian: 'Грузия',
    'north-caucasian': 'Северный Кавказ',
  },
  summary: (minutes, servings) => `${minutes} мин · порций: ${servings}`,

  searchRecipes: 'Найти рецепт',
  noRecipes: 'Подходящих рецептов нет.',
  haveAll: 'Всё есть',
  missing: 'Не хватает',

  pantry: 'Что есть дома?',
  pantryHint: 'Выберите продукты и найдите рецепты',
  pantryCount: (count) => `Выбрано продуктов: ${count}`,
  pantryStaples: 'Соль, перец и вода всегда считаются в наличии.',
  searchIngredients: 'Найти продукт',
  noIngredients: 'Такого продукта нет.',
  clear: 'Очистить',
  close: 'Закрыть',
  showRecipes: 'Показать рецепты',

  ingredients: 'Ингредиенты',
  steps: 'Приготовление',
  cooked: 'Приготовлено',
  cookedToday: 'Приготовлено сегодня',
  recipeNotFound: 'Рецепт не найден.',

  historyEmpty: 'Пока пусто. Откройте рецепт и нажмите «Приготовлено», и он появится здесь.',
  removeFromHistory: 'Удалить из истории',

  language: 'Язык',
  appearance: 'Оформление',
  system: 'Как в системе',
  light: 'Светлое',
  dark: 'Тёмное',

  shopping: 'Список покупок',
  shoppingTab: 'Список',
  addItem: 'Что купить?',
  shoppingEmpty: 'Список пуст. Выберите продукты выше или добавьте их из рецепта.',
  addTyped: 'Добавить в список',
  amount: 'Сколько',
  less: 'Меньше',
  more: 'Больше',
  remove: 'Удалить',
  removed: 'Удалено',
  undo: 'Вернуть',
  clearList: 'Очистить список',
  onlyBought: 'Купленное',
  everything: 'Всё',
  cancel: 'Отмена',
  done: 'Готово',
  share: 'Поделиться',
  addToList: 'В список',
  addIngredients: 'Добавить в список покупок',
  onList: 'В списке',
  anyTime: 'Время есть',
  upTo: (minutes) => `≤ ${minutes < 60 ? `${minutes} мин` : '1 час'}`,
  favorites: 'Избранное',
  addFavorite: 'Добавить в избранное',
  removeFavorite: 'Убрать из избранного',
  hide: 'Не предлагать',
  unhide: 'Предлагать снова',

  months: [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
  ],
};

export const strings: Record<Language, Strings> = { az, en, ru };
