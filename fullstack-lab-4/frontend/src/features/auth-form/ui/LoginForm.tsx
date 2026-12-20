import { useState, type SubmitEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../entities/auth';

export function LoginForm() {
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const nextErrors: { email?: string; password?: string } = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Введите корректный email.';
    }
    if (password.length < 6) {
      nextErrors.password = 'Пароль должен содержать минимум 6 символов.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setIsLoading(true);
    try {
      if (mode === 'login') {
        await login(email.trim(), password);
      } else {
        await register(email.trim(), password);
      }
      navigate('/');
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Ошибка запроса');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="card fade-in" onSubmit={handleSubmit} noValidate>
      {serverError && (
        <div className="error-banner" role="alert">
          <span>{serverError}</span>
        </div>
      )}

      <div className="form-group">
        <label htmlFor="email" className="label">
          Email
        </label>
        <input
          id="email"
          type="email"
          className={`input ${errors.email ? 'input-error' : ''}`}
          placeholder="user@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
        />
        {errors.email && <span className="error-text">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="password" className="label">
          Пароль
        </label>
        <input
          id="password"
          type="password"
          className={`input ${errors.password ? 'input-error' : ''}`}
          placeholder="••••••"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
          }}
        />
        {errors.password && <span className="error-text">{errors.password}</span>}
      </div>

      <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isLoading}>
        {isLoading ? 'Отправка...' : mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
      </button>

      <div style={{ marginTop: 14, textAlign: 'center', fontSize: '0.9rem' }}>
        <button
          type="button"
          className="btn btn-outline"
          style={{ width: '100%' }}
          onClick={() => {
            setMode((m) => (m === 'login' ? 'register' : 'login'));
            setServerError(null);
          }}
        >
          {mode === 'login' ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
        </button>
      </div>
    </form>
  );
}