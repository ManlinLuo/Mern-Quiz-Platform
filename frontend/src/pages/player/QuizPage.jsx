import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { submitQuiz } from '../../api/quiz.api.js';
import { useQuiz } from '../../context/QuizContext.jsx';

function QuizPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    state,
    setQuiz,
    selectAnswer,
    goNext,
    completeQuiz,
    resetQuiz,
  } = useQuiz();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (state.status === 'idle' && location.state?.quiz) {
      setQuiz(location.state.quiz);
    }
  }, [location.state, setQuiz, state.status]);

  const currentQuestion = state.questions[state.currentIndex];
  const selectedAnswer = useMemo(() => (
    state.answers.find((answer) => answer.questionId === currentQuestion?.id)
  ), [currentQuestion?.id, state.answers]);
  const isLastQuestion = state.currentIndex === state.questions.length - 1;

  if (state.status === 'idle' && !location.state?.quiz) {
    return <Navigate to="/quiz" replace />;
  }

  if (state.status === 'completed' && state.result) {
    return <Navigate to="/quiz/score" replace />;
  }

  if (!currentQuestion) {
    return (
      <div className="stack">
        <div className="card">
          <p className="muted">Loading quiz...</p>
        </div>
      </div>
    );
  }

  const handleSelect = (optionIndex) => {
    selectAnswer(currentQuestion.id, optionIndex);
  };

  const handleContinue = async () => {
    setError('');

    if (!selectedAnswer) {
      setError('Select an answer before continuing.');
      return;
    }

    if (!isLastQuestion) {
      goNext();
      return;
    }

    setSubmitting(true);

    try {
      const result = await submitQuiz(state.category, state.answers);
      completeQuiz(result);
      navigate('/quiz/score');
    } catch (err) {
      setError(err.message || 'Failed to submit quiz');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="stack">
      <div className="card">
        <div className="row space">
          <div>
            <p className="muted small" style={{ margin: 0 }}>
              Question {state.currentIndex + 1} of {state.questions.length}
            </p>
            <h2 style={{ margin: '6px 0 0' }}>{currentQuestion.text}</h2>
          </div>
          <span className="badge brand">{state.category}</span>
        </div>

        <div className="options">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer?.selectedAnswer === index;

            return (
              <button
                key={`${currentQuestion.id}-${index}`}
                type="button"
                className={`opt${isSelected ? ' selected' : ''}`}
                disabled={Boolean(selectedAnswer)}
                onClick={() => handleSelect(index)}
              >
                {option}
              </button>
            );
          })}
        </div>

        {error && <div className="error">{error}</div>}

        <div className="actions">
          <button
            type="button"
            className="btn primary"
            disabled={!selectedAnswer || submitting}
            onClick={handleContinue}
          >
            {isLastQuestion
              ? (submitting ? 'Submitting...' : 'Submit quiz')
              : 'Next question'}
          </button>
          <Link className="btn" to="/quiz" onClick={resetQuiz}>
            Quit
          </Link>
        </div>
      </div>
    </div>
  );
}

export default QuizPage;
