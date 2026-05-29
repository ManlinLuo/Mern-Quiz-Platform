import { Link, Navigate, useLocation } from 'react-router-dom';

function QuizReadyPage() {
  const location = useLocation();
  const quiz = location.state?.quiz;

  if (!quiz) {
    return <Navigate to="/quiz" replace />;
  }

  return (
    <div className="stack">
      <div className="card">
        <div className="row space">
          <div>
            <h2 style={{ margin: '6px 0 0' }}>Quiz ready</h2>
            <p className="muted small">Category: {quiz.category}</p>
          </div>
          <span className="badge brand">{quiz.total} questions</span>
        </div>

        <p style={{ marginTop: 12 }}>
          Your quiz is loaded and ready. Once you start, questions will be shown one at a time and
          each answer will be locked in immediately.
        </p>

        <div className="klist">
          <div className="kitem">
            <span className="kdot" aria-hidden="true" />
            <div>
              <strong>{quiz.total} questions selected</strong>
              The server already shuffled and prepared this quiz set for the chosen category.
            </div>
          </div>
          <div className="kitem">
            <span className="kdot" aria-hidden="true" />
            <div>
              <strong>No answer changes</strong>
              After you choose an option for a question, you cannot edit that answer later.
            </div>
          </div>
        </div>

        <div className="actions">
          <Link className="btn primary" to="/quiz/play" state={{ quiz }}>
            Start quiz
          </Link>
          <Link className="btn" to="/quiz">
            Choose another category
          </Link>
          <Link className="btn" to="/player">
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default QuizReadyPage;
