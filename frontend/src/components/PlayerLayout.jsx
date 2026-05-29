import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useQuiz } from '../context/QuizContext.jsx';
const playerLinks = [
  { to: '/player', label: 'Dashboard' },
  { to: '/history', label: 'History' },
  { to: '/leaderboard', label: 'Leaderboard' },
];

function PlayerLayout({ children }) {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { resetQuiz } = useQuiz();

  const handleLogout = () => {
    resetQuiz();
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="stack">
      <nav className="player-nav" aria-label="Player navigation">
        {playerLinks.map((link) => (
          <NavLink
            key={link.to}
            className={({ isActive }) => `player-nav-link${isActive ? ' selected' : ''}`}
            to={link.to}
          >
            {link.label}
          </NavLink>
        ))}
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

export default PlayerLayout;
