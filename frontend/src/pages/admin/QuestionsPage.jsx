import { useEffect, useMemo, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useLocation } from 'react-router-dom';
import * as adminApi from '../../api/admin.api.js';
import SelectField from '../../components/forms/SelectField.jsx';
import ErrorAlert from '../../components/ErrorAlert.jsx';
import LoadingSpinner from '../../components/LoadingSpinner.jsx';
import {
  questionFiltersDefaultValues,
  questionFiltersSchema,
} from '../../schemas/adminFilters.schema.js';

function QuestionsPage() {
  const location = useLocation();
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [busyId, setBusyId] = useState('');

  const filterForm = useForm({
    resolver: zodResolver(questionFiltersSchema),
    defaultValues: questionFiltersDefaultValues,
  });

  const activeCategory = filterForm.watch('category');
  const activeStatus = filterForm.watch('status');

  const notice = location.state?.notice || '';

  const loadQuestions = async () => {
    setIsLoading(true);
    setError('');

    try {
      const data = await adminApi.listQuestions();
      setQuestions(data);
    } catch (loadError) {
      setError(loadError.message || 'Failed to load questions');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  const categories = useMemo(
    () => [...new Set(questions.map((question) => question.category))].sort(),
    [questions],
  );

  const categoryFilterOptions = useMemo(
    () => [
      { label: 'All categories', value: 'all' },
      ...categories.map((category) => ({ label: category, value: category })),
    ],
    [categories],
  );

  const statusFilterOptions = [
    { label: 'All questions', value: 'all' },
    { label: 'Active only', value: 'active' },
    { label: 'Inactive only', value: 'inactive' },
  ];

  const filteredQuestions = useMemo(
    () =>
      questions.filter((question) => {
        const categoryMatches =
          activeCategory === 'all' || question.category === activeCategory;
        const statusMatches =
          activeStatus === 'all'
          || (activeStatus === 'active' && question.isActive)
          || (activeStatus === 'inactive' && !question.isActive);

        return categoryMatches && statusMatches;
      }),
    [questions, activeCategory, activeStatus],
  );

  const handleToggle = async (questionId) => {
    setBusyId(questionId);
    setActionError('');

    try {
      const updated = await adminApi.toggleQuestion(questionId);
      setQuestions((current) =>
        current.map((question) => (question.id === questionId ? updated : question)),
      );
    } catch (toggleError) {
      setActionError(toggleError.message || 'Failed to update question status');
    } finally {
      setBusyId('');
    }
  };

  const handleDelete = async (questionId) => {
    const confirmed = window.confirm('Delete this question? This action cannot be undone.');

    if (!confirmed) {
      return;
    }

    setBusyId(questionId);
    setActionError('');

    try {
      await adminApi.deleteQuestion(questionId);
      setQuestions((current) => current.filter((question) => question.id !== questionId));
    } catch (deleteError) {
      setActionError(deleteError.message || 'Failed to delete question');
    } finally {
      setBusyId('');
    }
  };

  return (
    <div className="stack">
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Questions</h2>
            <p className="muted" style={{ marginBottom: 0 }}>
              Review the question bank, filter by category, and manage item status.
            </p>
          </div>
          <div className="actions" style={{ marginTop: 0 }}>
            <button className="btn" type="button" onClick={loadQuestions}>
              Refresh
            </button>
            <Link className="btn primary" to="/admin/questions/new">
              New question
            </Link>
          </div>
        </div>

        {notice ? <div className="ok small">{notice}</div> : null}

        <FormProvider {...filterForm}>
          <form className="grid2" noValidate onSubmit={(event) => event.preventDefault()}>
            <SelectField
              name="category"
              label="Category"
              options={categoryFilterOptions}
            />
            <SelectField
              name="status"
              label="Status"
              options={statusFilterOptions}
            />
          </form>
        </FormProvider>

        <ErrorAlert message={error || actionError} />

        {isLoading ? (
          <LoadingSpinner label="Loading questions..." />
        ) : filteredQuestions.length ? (
          <table className="table">
            <thead>
              <tr>
                <th>Question</th>
                <th>Category</th>
                <th>Status</th>
                <th>Answer</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredQuestions.map((question) => {
                const isBusy = busyId === question.id;

                return (
                  <tr key={question.id}>
                    <td>
                      <div className="truncate">{question.text}</div>
                    </td>
                    <td>{question.category}</td>
                    <td>
                      <span className={`pill ${question.isActive ? 'on' : 'off'}`}>
                        {question.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>{question.correctAnswer + 1}</td>
                    <td>
                      <div className="actions admin-actions">
                        <Link
                          className="btn"
                          to={`/admin/questions/${question.id}/edit`}
                          state={{ question }}
                        >
                          Edit
                        </Link>
                        <button
                          className="btn"
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleToggle(question.id)}
                        >
                          {isBusy ? '...' : question.isActive ? 'Disable' : 'Enable'}
                        </button>
                        <button
                          className="btn danger"
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleDelete(question.id)}
                        >
                          {isBusy ? '...' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="item">
            <strong>No questions found.</strong>
            <div className="muted small">
              Try adjusting the filters or create a new question.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuestionsPage;
