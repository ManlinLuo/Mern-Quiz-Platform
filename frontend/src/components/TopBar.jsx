import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import ThemeToggle from './ThemeToggle.jsx';

function TopBar() {
  const { user, token, logout } = useAuth();

  return (
    <div className="topbar">
      <div className="left">
        <Link to="/" className="brand">
          Quiz Game
        </Link>
      </div>
      <div className="right">
        <ThemeToggle />
        {token ? (
          <>
            {user?.role === 'admin' ? <Link to="/admin">Admin</Link> : null}
            <span className="muted small">{user?.username}</span>
            <button className="btn" type="button" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/admin/login">Admin Login</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default TopBar;
