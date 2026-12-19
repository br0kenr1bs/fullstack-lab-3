interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div className="error-banner fade-in" role="alert">
      <span>{message}</span>
      {onRetry && (
        <button className="btn btn-outline" onClick={onRetry}>
          Повторить
        </button>
      )}
    </div>
  );
}