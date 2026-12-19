export type SentimentType = 'positive' | 'negative';
export type CategoryType = 'staff' | 'speed' | 'quality' | 'general';

export interface CommentItem {
  id: number;
  text: string;
  sentiment: SentimentType;
  category: CategoryType;
  created_at: string;
  user_id: number | null;
}

export const SENTIMENT_LABELS: Record<SentimentType, string> = {
  positive: 'Положительный',
  negative: 'Отрицательный',
};

export const CATEGORY_LABELS: Record<CategoryType, string> = {
  staff: 'Персонал',
  speed: 'Скорость',
  quality: 'Качество',
  general: 'Общий',
};