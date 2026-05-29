import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCategories, startQuiz } from '../../api/quiz.api.js';
import { useQuiz } from '../../context/QuizContext.jsx';

function CategorySelectPage() {
  const navigate = useNavigate();
  const { setQuiz } = useQuiz();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [startingCategory, setStartingCategory] = useState('');

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch((err) => setError(err.message || 'Failed to load categories'))
      .finally(() => setLoading(false));
  }, []);

  const handleSelect = async (category) => {
    setError('');
    setStartingCategory(category);

    try {
      const quiz = await startQuiz(category);
      setQuiz(quiz);
      navigate('/quiz/ready', { state: { quiz } });
    } catch (err) {
      setError(err.message || 'Failed to start quiz');
    } finally {
      setStartingCategory('');
    }
  };

  return (
    <div className="stack">
      <div className="card">
        <h2 style={{ margin: '0 0 8px' }}>Choose a category</h2>
        <p className="muted">
          Select a category. Each quiz uses up to 10 questions from that category (same count for every player in that category).
        </p>

        {loading && <p className="muted">Loading categories...</p>}
        {error && <div className="error">{error}</div>}

        {!loading && categories.length === 0 && !error && (
          <p className="muted">No categories available yet.</p>
        )}

        <div className="options">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className="opt"
              disabled={startingCategory === category}
              onClick={() => handleSelect(category)}
            >
              {startingCategory === category ? 'Starting...' : category}
            </button>
          ))}
        </div>

        <div className="actions">
          <Link className="btn" to="/player">
            Back to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CategorySelectPage;
