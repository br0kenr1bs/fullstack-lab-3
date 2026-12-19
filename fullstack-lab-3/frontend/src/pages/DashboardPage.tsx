import { CommentCard, type CommentItem } from '../entities/comment';
import { EmptyState } from '../shared/ui/EmptyState';

interface DashboardPageProps {
  comments: CommentItem[];
}

export function DashboardPage({ comments }: DashboardPageProps) {
  const total = comments.length;
  const positive = comments.filter((c) => c.sentiment === 'positive').length;
  const negative = comments.filter((c) => c.sentiment === 'negative').length;
  const posPercent = total > 0 ? Math.round((positive / total) * 100) : 0;

  return (
    <section className="fade-in">
      <h1 className="page-title">Дашборд</h1>
      <p className="page-subtitle">Сводная статистика по проанализированным отзывам</p>

      <div className="stats-grid">
        <div className="card">
          <div className="stat-label">Всего комментариев</div>
          <div className="stat-value">{total}</div>
        </div>
        <div className="card">
          <div className="stat-label">Положительных</div>
          <div className="stat-value" style={{ color: '#166534' }}>
            {positive}
          </div>
        </div>
        <div className="card">
          <div className="stat-label">Отрицательных</div>
          <div className="stat-value" style={{ color: '#991b1b' }}>
            {negative}
          </div>
        </div>
        <div className="card">
          <div className="stat-label">Доля позитива</div>
          <div className="stat-value" style={{ color: '#2563eb' }}>
            {posPercent}%
          </div>
        </div>
      </div>

      <h2 style={{ fontSize: '1.2rem', marginBottom: 14 }}>Последние отзывы</h2>
      {comments.length === 0 ? (
        <EmptyState
          title="Нет данных"
          description="Перейдите в раздел «Анализ», чтобы добавить первый комментарий."
        />
      ) : (
        <div className="comments-list">
          {comments.slice(0, 3).map((comment) => (
            <CommentCard key={comment.id} comment={comment} />
          ))}
        </div>
      )}
    </section>
  );
}