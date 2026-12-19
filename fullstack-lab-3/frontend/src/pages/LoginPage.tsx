import { LoginForm } from '../features/auth-form';

export function LoginPage() {
  return (
    <section className="auth-wrapper fade-in">
      <h1 className="page-title" style={{ textAlign: 'center' }}>
        Вход в систему
      </h1>
      <p className="page-subtitle" style={{ textAlign: 'center' }}>
        Авторизуйтесь для доступа к классификатору комментариев
      </p>
      <LoginForm />
    </section>
  );
}