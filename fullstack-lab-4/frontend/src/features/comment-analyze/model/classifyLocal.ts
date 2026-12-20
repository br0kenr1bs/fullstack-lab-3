import { type CategoryType, type SentimentType } from '../../../entities/comment';

const POSITIVE_WORDS = [
  'отличн', 'хорош', 'супер', 'быстр', 'вежлив', 'приятн', 'вкусн',
  'качествен', 'понравил', 'рекоменд', 'класс', 'удобн', 'прекрасн',
  'замечательн', 'спасибо', 'доволен', 'довольна', 'идеальн', 'молодц',
  'оперативн', 'доброжелательн', 'надежн',
];

const NEGATIVE_WORDS = [
  'ужасн', 'плох', 'медлен', 'долг', 'хам', 'груб', 'невежлив',
  'некачествен', 'сломал', 'брак', 'не понравил', 'разочарован',
  'отвратительн', 'кошмар', 'опозда', 'грязн', 'холодн', 'дорог',
  'проблем', 'ужас', 'худш', 'не совету', 'не рекоменд', 'обман',
];

const CATEGORY_KEYWORDS: Record<Exclude<CategoryType, 'general'>, string[]> = {
  staff: [
    'персонал', 'сотрудник', 'менеджер', 'администратор', 'официант',
    'консультант', 'поддержк', 'оператор', 'продавец', 'вежлив', 'хам',
    'груб', 'обслужив', 'отношени', 'помог', 'подсказал',
  ],
  speed: [
    'скорост', 'быстр', 'медлен', 'долг', 'ждат', 'ожидани', 'очеред',
    'оперативн', 'время', 'минут', 'час', 'опозда', 'задержк', 'доставк',
    'моментальн', 'сразу', 'тянул',
  ],
  quality: [
    'качеств', 'брак', 'сломал', 'работает', 'прочн', 'материал',
    'вкусн', 'свеж', 'грязн', 'чист', 'сборк', 'надежн', 'товар',
    'продукт', 'услуг', 'результат', 'поломк',
  ],
};

export function classifyLocal(text: string): { sentiment: SentimentType; category: CategoryType } {
  const cleaned = text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ');

  const posScore = POSITIVE_WORDS.filter((w) => cleaned.includes(w)).length;
  let negScore = NEGATIVE_WORDS.filter((w) => cleaned.includes(w)).length;

  if (
    cleaned.includes('не хорош') ||
    cleaned.includes('не отличн') ||
    cleaned.includes('не быстр') ||
    cleaned.includes('не вежлив')
  ) {
    negScore += 2;
  }

  const sentiment: SentimentType = posScore >= negScore ? 'positive' : 'negative';

  let bestCategory: CategoryType = 'general';
  let bestScore = 0;

  (Object.keys(CATEGORY_KEYWORDS) as Array<Exclude<CategoryType, 'general'>>).forEach((cat) => {
    const score = CATEGORY_KEYWORDS[cat].filter((kw) => cleaned.includes(kw)).length;
    if (score > bestScore) {
      bestScore = score;
      bestCategory = cat;
    }
  });

  return { sentiment, category: bestCategory };
}