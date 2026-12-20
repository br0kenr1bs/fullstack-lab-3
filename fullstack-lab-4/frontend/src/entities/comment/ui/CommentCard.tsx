import { CATEGORY_LABELS, type CommentItem, SENTIMENT_LABELS } from '../model/types';

interface CommentCardProps {
  comment: CommentItem;
  onDelete?: (id: number) => void;
}

export function CommentCard({ comment, onDelete }: CommentCardProps) {
  const formattedDate = new Date(comment.created_at).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <article className="card fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div className="badges">
          <span
            className={`badge ${
              comment.sentiment === 'positive' ? 'badge-positive' : 'badge-negative'
            }`}
          >
            {SENTIMENT_LABELS[comment.sentiment]}
          </span>
          <span className="badge badge-category">{CATEGORY_LABELS[comment.category]}</span>
        </div>
        <span style={{ color: '#64748b', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
          {formattedDate}
        </span>
      </div>

      <p style={{ marginTop: 4, marginBottom: onDelete ? 12 : 0 }}>{comment.text}</p>

      {onDelete && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn btn-outline" onClick={() => onDelete(comment.id)}>
            Удалить
          </button>
        </div>
      )}
    </article>
  );
}