import { useEffect, useMemo, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import * as adminApi from '../../api/admin.api.js';
import ErrorAlert from '../../components/ErrorAlert.jsx';
import LoadingSpinner from '../../components/LoadingSpinner.jsx';
import CheckboxField from '../../components/forms/CheckboxField.jsx';
import SelectField from '../../components/forms/SelectField.jsx';
import TextField from '../../components/forms/TextField.jsx';
import { questionDefaultValues, questionSchema } from '../../schemas/question.schema.js';

const answerOptions = [
  { value: 0, label: 'Option 1' },
  { value: 1, label: 'Option 2' },
  { value: 2, label: 'Option 3' },
  { value: 3, label: 'Option 4' },
];

function toFormValues(question) {
  return {
    text: question.text || '',
    options: Array.isArray(question.options) && question.options.length === 4
      ? question.options
      : ['', '', '', ''],
    correctAnswer: question.correctAnswer ?? 0,
    category: question.category || '',
    isActive: question.isActive ?? true,
  };
}

function QuestionFormPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const initialQuestion = location.state?.question || null;
  const [isLoading, setIsLoading] = useState(isEditMode && !initialQuestion);
  const [loadError, setLoadError] = useState('');
  const [submitError, setSubmitError] = useState('');

  const form = useForm({
    resolver: zodResolver(questionSchema),
    defaultValues: initialQuestion ? toFormValues(initialQuestion) : questionDefaultValues,
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = form;

  useEffect(() => {
    if (!isEditMode || initialQuestion) {
      return;
    }

    let isMounted = true;

    const loadQuestion = async () => {
      setIsLoading(true);
      setLoadError('');

      try {
        const questions = await adminApi.listQuestions();
        const question = questions.find((item) => item.id === id);

        if (!question) {
          throw new Error('Question not found');
        }

        if (isMounted) {
          reset(toFormValues(question));
        }
      } catch (error) {
        if (isMounted) {
          setLoadError(error.message || 'Failed to load question');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadQuestion();

    return () => {
      isMounted = false;
    };
  }, [id, initialQuestion, isEditMode, reset]);

  const pageTitle = useMemo(
    () => (isEditMode ? 'Edit Question' : 'New Question'),
    [isEditMode],
  );

  const onSubmit = async (values) => {
    setSubmitError('');

    try {
      if (isEditMode) {
        await adminApi.updateQuestion(id, values);
        navigate('/admin/questions', {
          replace: true,
          state: { notice: 'Question updated successfully.' },
        });
        return;
      }

      await adminApi.createQuestion(values);
      navigate('/admin/questions', {
        replace: true,
        state: { notice: 'Question created successfully.' },
      });
    } catch (error) {
      setSubmitError(error.message || 'Failed to save question');
    }
  };

  if (isLoading) {
    return <LoadingSpinner label="Loading question..." />;
  }

  return (
    <div className="stack">
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">{pageTitle}</h2>
            <p className="muted" style={{ marginBottom: 0 }}>
              {isEditMode
                ? 'Update the question text, options, answer index, and visibility.'
                : 'Create a new multiple-choice question with exactly four options.'}
            </p>
          </div>
          <div className="actions" style={{ marginTop: 0 }}>
            <Link className="btn" to="/admin/questions">
              Back to questions
            </Link>
          </div>
        </div>

        <ErrorAlert message={loadError || submitError} />

        {!loadError ? (
          <FormProvider {...form}>
            <form onSubmit={handleSubmit(onSubmit)} className="form" noValidate>
              <TextField
                name="text"
                label="Question text"
                multiline
                rows={4}
                placeholder="Enter the question prompt"
              />

              <div className="grid2">
                <TextField name="options.0" label="Option 1" type="text" />
                <TextField name="options.1" label="Option 2" type="text" />
                <TextField name="options.2" label="Option 3" type="text" />
                <TextField name="options.3" label="Option 4" type="text" />
              </div>

              <div className="grid2">
                <TextField name="category" label="Category" type="text" />
                <SelectField
                  name="correctAnswer"
                  label="Correct answer"
                  options={answerOptions}
                />
              </div>

              <CheckboxField
                name="isActive"
                label="Make this question active immediately"
              />

              <div className="actions">
                <button className="btn primary" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Saving...' : isEditMode ? 'Save changes' : 'Create question'}
                </button>
                <Link className="btn" to="/admin/questions">
                  Cancel
                </Link>
              </div>
            </form>
          </FormProvider>
        ) : null}
      </div>
    </div>
  );
}

export default QuestionFormPage;
