import { Link, Navigate } from 'react-router-dom';
import { useQuiz } from '../../context/QuizContext.jsx';

function ScorePage() {
  const { state, resetQuiz } = useQuiz();
  const result = state.result;

  if (state.status !== 'completed' || !result) {
    return <Navigate to="/quiz" replace />;
  }

  return (
    <div className="stack">
      <div className="card">
        <div className="row space">
          <div>
            <p className="muted small" style={{ margin: 0 }}>
              Final result
            </p>
            <h2 style={{ margin: '6px 0 0' }}>Quiz complete</h2>
            <p className="muted small">Category: {result.category}</p>
          </div>
          <span className="badge brand">
            {result.score} / {result.total}
          </span>
        </div>

        <p className="score">
          You scored {result.score} out of {result.total}.
        </p>

        <div className="actions">
          <Link className="btn primary" to="/quiz" onClick={resetQuiz}>
            Play again
          </Link>
          <Link className="btn" to="/player">
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ScorePage;
