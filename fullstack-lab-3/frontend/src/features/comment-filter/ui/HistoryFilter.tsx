import { type CategoryType, type SentimentType } from '../../../entities/comment';

interface HistoryFilterProps {
  search: string;
  sentiment: SentimentType | 'all';
  category: CategoryType | 'all';
  onSearchChange: (val: string) => void;
  onSentimentChange: (val: SentimentType | 'all') => void;
  onCategoryChange: (val: CategoryType | 'all') => void;
}

export function HistoryFilter({
  search,
  sentiment,
  category,
  onSearchChange,
  onSentimentChange,
  onCategoryChange,
}: HistoryFilterProps) {
  return (
    <div className="filter-bar fade-in">
      <input
        type="text"
        className="input"
        placeholder="Поиск по тексту отзыва..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select
        className="select"
        value={sentiment}
        onChange={(e) => onSentimentChange(e.target.value as SentimentType | 'all')}
      >
        <option value="all">Все тональности</option>
        <option value="positive">Положительные</option>
        <option value="negative">Отрицательные</option>
      </select>

      <select
        className="select"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value as CategoryType | 'all')}
      >
        <option value="all">Все категории</option>
        <option value="staff">Персонал</option>
        <option value="speed">Скорость</option>
        <option value="quality">Качество</option>
        <option value="general">Общий</option>
      </select>
    </div>
  );
}