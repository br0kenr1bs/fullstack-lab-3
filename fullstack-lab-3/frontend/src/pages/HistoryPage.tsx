import { useEffect, useMemo, useState } from 'react';
import { type CategoryType, CommentCard, type CommentItem, type SentimentType } from '../entities/comment';
import { HistoryFilter } from '../features/comment-filter';
import { EmptyState } from '../shared/ui/EmptyState';
import { ErrorBanner } from '../shared/ui/ErrorBanner';
import { Loader } from '../shared/ui/Loader';

interface HistoryPageProps {
  comments: CommentItem[];
  onDeleteComment: (id: number) => void;
}

export function HistoryPage({ comments, onDeleteComment }: HistoryPageProps) {
  const [search, setSearch] = useState('');
  const [sentiment, setSentiment] = useState<SentimentType | 'all'>('all');
  const [category, setCategory] = useState<CategoryType | 'all'>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = () => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      setIsLoading(false);
    }, 350);
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredComments = useMemo(() => {
    const q = search.trim().toLowerCase();
    return comments.filter((c) => {
      const matchText = q === '' || c.text.toLowerCase().includes(q);
      const matchSentiment = sentiment === 'all' || c.sentiment === sentiment;
      const matchCategory = category === 'all' || c.category === category;
      return matchText && matchSentiment && matchCategory;
    });
  }, [comments, search, sentiment, category]);

  return (
    <section className="fade-in">
      <h1 className="page-title">История запросов</h1>
      <p className="page-subtitle">Просмотр, фильтрация и удаление сохранённых комментариев</p>

      <HistoryFilter
        search={search}
        sentiment={sentiment}
        category={category}
        onSearchChange={setSearch}
        onSentimentChange={setSentiment}
        onCategoryChange={setCategory}
      />

      {error && <ErrorBanner message={error} onRetry={loadData} />}

      {isLoading ? (
        <Loader text="Загрузка истории отзывов..." />
      ) : filteredComments.length === 0 ? (
        <EmptyState
          title="Ничего не найдено"
          description="Попробуйте изменить параметры поиска или фильтры."
        />
      ) : (
        <div className="comments-list">
          {filteredComments.map((comment) => (
            <CommentCard key={comment.id} comment={comment} onDelete={onDeleteComment} />
          ))}
        </div>
      )}
    </section>
  );
}