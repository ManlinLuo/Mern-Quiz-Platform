import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useQuiz } from '../context/QuizContext.jsx';
const adminLinks = [
  { to: '/admin', label: 'Overview' },
  { to: '/admin/questions', label: 'Questions' },
  { to: '/admin/import', label: 'Import' },
];

function AdminLayout({ children }) {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { resetQuiz } = useQuiz();

  const handleLogout = () => {
    resetQuiz();
    logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="stack">
      <nav className="player-nav" aria-label="Admin navigation">
        {adminLinks.map((link) => (
          <NavLink
            key={link.to}
            className={({ isActive }) => `player-nav-link${isActive ? ' selected' : ''}`}
            to={link.to}
            end={link.to === '/admin'}
          >
            {link.label}
          </NavLink>
        ))}
        <NavLink className="player-nav-link" to="/player">
          Player app
        </NavLink>
        <button
          className="player-nav-link player-nav-logout"
          type="button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </nav>
      {children}
    </div>
  );
}

export default AdminLayout;
