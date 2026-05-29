import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyScores } from '../../api/score.api.js';
import ErrorAlert from '../../components/ErrorAlert.jsx';
import LoadingSpinner from '../../components/LoadingSpinner.jsx';

function formatDate(value) {
  if (!value) {
    return 'Unknown date';
  }

  return new Date(value).toLocaleString();
}

function getQuestion(answer) {
  return answer.questionId || {};
}

function getSelectedOption(answer) {
  const question = getQuestion(answer);
  return question.options?.[answer.selectedAnswer] || `Option ${answer.selectedAnswer + 1}`;
}

function HistoryPage() {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getMyScores()
      .then(setScores)
      .catch((err) => setError(err.message || 'Failed to load quiz history'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="stack">
      <div className="card">
        <div className="row space">
          <div>
            <p className="muted small" style={{ margin: 0 }}>
              Player history
            </p>
            <h2 style={{ margin: '6px 0 0' }}>Quiz Attempts</h2>
          </div>
          <Link className="btn" to="/quiz">
            Start Quiz
          </Link>
        </div>

        {loading && <LoadingSpinner label="Loading history..." />}
        <ErrorAlert message={error} />

        {!loading && scores.length === 0 && !error && (
          <p className="muted">No quiz attempts yet.</p>
        )}

        <div className="list">
          {scores
            .filter((score) => score.category?.trim())
            .map((score) => (
            <details className="item" key={score.id}>
              <summary>
                <strong>{score.category}</strong>
                {' - '}
                {score.score} / {score.total}
                {' - '}
                <span className="muted">{formatDate(score.createdAt)}</span>
              </summary>

              <div className="list">
                {score.answers.map((answer, index) => {
                  const question = getQuestion(answer);

                  return (
                    <div className="item" key={`${score.id}-${index}`}>
                      <div className="row space">
                        <strong>
                          {index + 1}. {question.text || 'Question unavailable'}
                        </strong>
                        <span className={`pill ${answer.isCorrect ? 'on' : 'off'}`}>
                          {answer.isCorrect ? 'Correct' : 'Incorrect'}
                        </span>
                      </div>
                      <p className="muted small">
                        Selected: {getSelectedOption(answer)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HistoryPage;
