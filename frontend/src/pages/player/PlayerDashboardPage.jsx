import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

function PlayerDashboardPage() {
  const { user } = useAuth();

  return (
    <div className="stack">
      <div className="card">
        <div className="row space">
          <div>
            <h2 style={{ margin: '6px 0 0' }}>Player Dashboard</h2>
            <p className="muted small">Welcome back, {user?.username}</p>
          </div>
          {user?.role === 'admin' ? <span className="pill on">admin</span> : null}
        </div>
        <p style={{ marginTop: 12 }}>
          Pick a category and complete a quiz. Your attempts and scores will appear here as the
          player features are built out.
        </p>
        <div className="actions">
          <Link className="btn primary" to="/quiz">
            Start Quiz
          </Link>
          <Link className="btn" to="/">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PlayerDashboardPage;
