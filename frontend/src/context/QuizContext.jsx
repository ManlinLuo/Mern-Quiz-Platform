import {
  createContext,
  useContext,
  useMemo,
  useReducer,
} from 'react';

const initialState = {
  category: '',
  questions: [],
  currentIndex: 0,
  answers: [],
  status: 'idle',
  result: null,
};

const QuizContext = createContext(null);

function quizReducer(state, action) {
  switch (action.type) {
    case 'SET_QUIZ':
      return {
        ...initialState,
        category: action.payload.category,
        questions: action.payload.questions,
        status: 'in_progress',
      };
    case 'SELECT_ANSWER': {
      const alreadyAnswered = state.answers.some(
        (answer) => answer.questionId === action.payload.questionId,
      );

      if (alreadyAnswered) {
        return state;
      }

      return {
        ...state,
        answers: [...state.answers, action.payload],
      };
    }
    case 'NEXT': {
      const isLastQuestion = state.currentIndex >= state.questions.length - 1;

      return {
        ...state,
        currentIndex: isLastQuestion
          ? state.currentIndex
          : state.currentIndex + 1,
      };
    }
    case 'COMPLETE':
      return {
        ...state,
        status: 'completed',
        result: action.payload,
      };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  const setQuiz = (quiz) => {
    dispatch({
      type: 'SET_QUIZ',
      payload: {
        category: quiz.category,
        questions: quiz.questions || [],
      },
    });
  };

  const selectAnswer = (questionId, selectedAnswer) => {
    dispatch({
      type: 'SELECT_ANSWER',
      payload: {
        questionId,
        selectedAnswer,
      },
    });
  };

  const goNext = () => {
    dispatch({ type: 'NEXT' });
  };

  const completeQuiz = (result) => {
    dispatch({
      type: 'COMPLETE',
      payload: result,
    });
  };

  const resetQuiz = () => {
    dispatch({ type: 'RESET' });
  };

  const value = useMemo(
    () => ({
      state,
      dispatch,
      setQuiz,
      selectAnswer,
      goNext,
      completeQuiz,
      resetQuiz,
    }),
    [state],
  );

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuiz() {
  const context = useContext(QuizContext);

  if (!context) {
    throw new Error('useQuiz must be used within QuizProvider');
  }

  return context;
}

export default QuizContext;
