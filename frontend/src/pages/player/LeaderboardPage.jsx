import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getLeaderboard } from '../../api/leaderboard.api.js';
import ErrorAlert from '../../components/ErrorAlert.jsx';
import LoadingSpinner from '../../components/LoadingSpinner.jsx';

function LeaderboardPage() {
  const [leaderboards, setLeaderboards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getLeaderboard()
      .then(setLeaderboards)
      .catch((err) => setError(err.message || 'Failed to load leaderboard'))
      .finally(() => setLoading(false));
  }, []);

  const hasEntries = leaderboards.some((board) => board.entries.length > 0);

  return (
    <div className="stack">
      <div className="card">
        <div className="row space">
          <div>
            <p className="muted small" style={{ margin: 0 }}>
              Best score per player, per category
            </p>
            <h2 style={{ margin: '6px 0 0' }}>Leaderboard</h2>
          </div>
          <Link className="btn" to="/quiz">
            Start Quiz
          </Link>
        </div>

        {loading && <LoadingSpinner label="Loading leaderboard..." />}
        <ErrorAlert message={error} />

        {!loading && !hasEntries && !error && (
          <p className="muted">No scores have been submitted yet.</p>
        )}

        {leaderboards
          .filter((board) => board.category?.trim())
          .map((board) => (
          <section className="stack" key={board.category} style={{ marginTop: 20 }}>
            <div className="row space">
              <h3 style={{ margin: 0 }}>{board.category}</h3>
              <span className="badge brand">Category leaderboard</span>
            </div>

            {board.entries.length === 0 ? (
              <p className="muted small">No attempts in this category yet.</p>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Player</th>
                    <th>Best score</th>
                  </tr>
                </thead>
                <tbody>
                  {board.entries.map((entry, index) => (
                    <tr key={`${board.category}-${entry.userId || entry.username}`}>
                      <td>{index + 1}</td>
                      <td>{entry.username}</td>
                      <td>{entry.score}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

export default LeaderboardPage;
