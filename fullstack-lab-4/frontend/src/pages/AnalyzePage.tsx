import { useState } from 'react';
import { CommentCard, type CommentItem } from '../entities/comment';
import { AnalyzeForm } from '../features/comment-analyze';

interface AnalyzePageProps {
  onAddComment: (comment: CommentItem) => void;
}

export function AnalyzePage({ onAddComment }: AnalyzePageProps) {
  const [lastResult, setLastResult] = useState<CommentItem | null>(null);

  const handleAnalyzed = (newComment: CommentItem) => {
    onAddComment(newComment);
    setLastResult(newComment);
  };

  return (
    <section className="fade-in">
      <h1 className="page-title">Анализ комментария</h1>
      <p className="page-subtitle">
        Определение тональности (положительный / отрицательный) и категории (персонал, скорость, качество, общий)
      </p>

      <AnalyzeForm onAnalyzed={handleAnalyzed} />

      {lastResult && (
        <div style={{ marginTop: 24 }} className="fade-in">
          <h2 style={{ fontSize: '1.15rem', marginBottom: 12 }}>Результат анализа</h2>
          <CommentCard comment={lastResult} />
        </div>
      )}
    </section>
  );
}