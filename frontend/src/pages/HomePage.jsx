import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getHealth } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

function HomePage() {
  const [apiStatus, setApiStatus] = useState('checking');
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    getHealth()
      .then((data) => setApiStatus(data.status))
      .catch(() => setApiStatus('unavailable'));
  }, []);

  return (
    <div className="card hero">
      <h2>Single-player Quiz</h2>
      <p className="muted">
        Choose a category, answer 6–10 random questions, and track your score. Sign in to start
        playing.
      </p>
      <p className="muted small">API health: {apiStatus}</p>
      {isAuthenticated ? (
        <>
          <p className="ok small">Signed in as {user.username}</p>
          <div className="row">
            <Link className="btn primary" to="/quiz">
              Start Quiz
            </Link>
            <Link className="btn" to="/player">
              Dashboard
            </Link>
          </div>
        </>
      ) : (
        <div className="row">
          <Link className="btn primary" to="/login">
            Login
          </Link>
          <Link className="btn" to="/register">
            Register
          </Link>
        </div>
      )}
    </div>
  );
}

export default HomePage;
