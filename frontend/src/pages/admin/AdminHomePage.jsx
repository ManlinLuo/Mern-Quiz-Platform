import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

function AdminHomePage() {
  const { user } = useAuth();

  return (
    <div className="stack">
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Admin Overview</h2>
            <p className="muted" style={{ marginBottom: 0 }}>
              Welcome back, {user?.username}. Your admin shell is ready for question management.
            </p>
          </div>
          <span className="badge brand">Admin</span>
        </div>

        <div className="klist">
          <div className="kitem">
            <span className="kdot" aria-hidden="true" />
            <div>
              <strong>Question CRUD</strong>
              Use the upcoming admin question screens to create, edit, delete, and toggle
              questions.
            </div>
          </div>
          <div className="kitem">
            <span className="kdot" aria-hidden="true" />
            <div>
              <strong>Bulk import</strong>
              Paste a JSON array and import multiple questions in one request.
            </div>
          </div>
        </div>

        <div className="actions">
          <Link className="btn primary" to="/admin/questions">
            Manage questions
          </Link>
          <Link className="btn" to="/admin/import">
            Import questions
          </Link>
          <Link className="btn primary" to="/player">
            Open player dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminHomePage;
