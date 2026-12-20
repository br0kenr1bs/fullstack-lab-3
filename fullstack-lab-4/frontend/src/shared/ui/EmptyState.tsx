interface EmptyStateProps {
  title: string;
  description?: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="state-box fade-in">
      <h3 style={{ color: '#1e293b', marginBottom: 6 }}>{title}</h3>
      {description && <p>{description}</p>}
    </div>
  );
}