import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

function NotFoundPage() {
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="card">
      <h2>Not found</h2>
      <p className="muted">
        The page <code>{location.pathname}</code> does not exist or is no longer available.
      </p>
      <div className="actions">
        <Link className="btn primary" to="/">
          Back to home
        </Link>
        {isAuthenticated ? (
          <>
            <Link className="btn" to="/player">
              Player dashboard
            </Link>
            {user?.role === 'admin' ? (
              <Link className="btn" to="/admin">
                Admin dashboard
              </Link>
            ) : null}
          </>
        ) : (
          <Link className="btn" to="/login">
            Login
          </Link>
        )}
      </div>
    </div>
  );
}

export default NotFoundPage;
