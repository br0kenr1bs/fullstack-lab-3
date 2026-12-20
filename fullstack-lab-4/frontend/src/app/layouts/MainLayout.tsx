import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../entities/auth';

export function MainLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <header className="header">
        <div className="header-inner">
          <NavLink to="/" className="brand">
            CommentClassifier
          </NavLink>
          <nav className="nav">
            {user ? (
              <>
                <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Дашборд
                </NavLink>
                <NavLink to="/analyze" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Анализ
                </NavLink>
                <NavLink to="/history" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  История
                </NavLink>
                <span className="nav-link" style={{ color: '#1e293b', cursor: 'default' }}>
                  {user.email}
                </span>
                <button className="btn btn-outline" onClick={handleLogout}>
                  Выйти
                </button>
              </>
            ) : (
              <NavLink to="/login" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Вход
              </NavLink>
            )}
          </nav>
        </div>
      </header>

      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}