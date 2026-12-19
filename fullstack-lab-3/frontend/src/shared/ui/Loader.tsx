interface LoaderProps {
  text?: string;
}

export function Loader({ text = 'Загрузка данных...' }: LoaderProps) {
  return (
    <div className="state-box fade-in">
      <div className="spinner" />
      <p>{text}</p>
    </div>
  );
}