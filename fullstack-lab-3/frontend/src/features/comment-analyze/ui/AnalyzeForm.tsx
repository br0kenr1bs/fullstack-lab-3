import { type FormEvent, useState } from 'react';
import { type CommentItem } from '../../../entities/comment';
import { classifyLocal } from '../model/classifyLocal';

interface AnalyzeFormProps {
  onAnalyzed: (newComment: CommentItem) => void;
}

export function AnalyzeForm({ onAnalyzed }: AnalyzeFormProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();

    if (trimmed.length < 3) {
      setError('Введите минимум 3 символа для анализа комментария.');
      return;
    }
    if (trimmed.length > 2000) {
      setError('Текст комментария не должен превышать 2000 символов.');
      return;
    }

    setError(null);
    setIsLoading(true);

    setTimeout(() => {
      const result = classifyLocal(trimmed);
      const newComment: CommentItem = {
        id: Date.now(),
        text: trimmed,
        sentiment: result.sentiment,
        category: result.category,
        created_at: new Date().toISOString(),
        user_id: 1,
      };
      onAnalyzed(newComment);
      setText('');
      setIsLoading(false);
    }, 550);
  };

  return (
    <form className="card fade-in" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="comment-text" className="label">
          Текст отзыва или комментария
        </label>
        <textarea
          id="comment-text"
          className={`textarea ${error ? 'input-error' : ''}`}
          rows={4}
          placeholder="Например: Очень вежливый персонал, но доставка была долгой..."
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError(null);
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
          {error ? <span className="error-text">{error}</span> : <span />}
          <span style={{ color: '#64748b' }}>{text.length} / 2000</span>
        </div>
      </div>

      <button type="submit" className="btn btn-primary" disabled={isLoading}>
        {isLoading ? 'Анализ...' : 'Классифицировать'}
      </button>
    </form>
  );
}