import { useMemo, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as adminApi from '../../api/admin.api.js';
import ErrorAlert from '../../components/ErrorAlert.jsx';
import TextField from '../../components/forms/TextField.jsx';
import {
  importQuestionsDefaultValues,
  importQuestionsSchema,
} from '../../schemas/import.schema.js';

const importExample = `[
  {
    "text": "Capital of Australia?",
    "options": ["Sydney", "Melbourne", "Canberra", "Perth"],
    "correctAnswer": 2,
    "category": "Geography",
    "isActive": true
  },
  {
    "text": "3 + 4 = ?",
    "options": ["5", "6", "7", "8"],
    "correctAnswer": 2,
    "category": "Math"
  }
]`;

function buildSummary(questions) {
  const byCategory = questions.reduce((accumulator, question) => {
    const key = question.category || 'Uncategorized';
    accumulator.set(key, (accumulator.get(key) || 0) + 1);
    return accumulator;
  }, new Map());

  return [...byCategory.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([category, count]) => ({ category, count }));
}

function ImportPage() {
  const [apiError, setApiError] = useState('');
  const [result, setResult] = useState(null);
  const form = useForm({
    resolver: zodResolver(importQuestionsSchema),
    defaultValues: importQuestionsDefaultValues,
  });

  const {
    handleSubmit,
    reset,
    watch,
    formState: { isSubmitting },
  } = form;

  const questionsJsonValue = watch('questionsJson');

  const preview = useMemo(() => {
    if (!questionsJsonValue?.trim()) {
      return { count: 0, categories: [] };
    }

    try {
      const parsed = JSON.parse(questionsJsonValue);

      if (!Array.isArray(parsed)) {
        return { count: 0, categories: [] };
      }

      return {
        count: parsed.length,
        categories: buildSummary(parsed),
      };
    } catch {
      return { count: 0, categories: [] };
    }
  }, [questionsJsonValue]);

  const onSubmit = async ({ questionsJson }) => {
    setApiError('');

    try {
      const data = await adminApi.bulkImportQuestions(questionsJson);
      setResult(data);
      reset(importQuestionsDefaultValues);
    } catch (error) {
      setResult(null);
      setApiError(error.message || 'Failed to import questions');
    }
  };

  return (
    <div className="cards">
      <div className="card span-6">
        <div className="card-header">
          <div>
            <h2 className="card-title">Bulk Import</h2>
            <p className="muted" style={{ marginBottom: 0 }}>
              Paste a JSON array of questions to create multiple entries in one request.
            </p>
          </div>
          <span className="badge brand">{preview.count} items</span>
        </div>

        <FormProvider {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="form" noValidate>
            <TextField
              name="questionsJson"
              label="Questions JSON"
              multiline
              rows={18}
              spellCheck={false}
              placeholder={importExample}
              hint="Each question needs text, four options, correctAnswer (0-3), and category."
            />

            <ErrorAlert message={apiError} />

            {result ? (
              <div className="item">
                <strong>Import completed</strong>
                <div className="muted small">
                  Added {result.createdCount} question{result.createdCount === 1 ? '' : 's'}.
                </div>
              </div>
            ) : null}

            <div className="actions">
              <button className="btn primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Importing...' : 'Import questions'}
              </button>
              <button
                className="btn"
                type="button"
                onClick={() => {
                  reset(importQuestionsDefaultValues);
                  setApiError('');
                  setResult(null);
                }}
              >
                Clear
              </button>
            </div>
          </form>
        </FormProvider>
      </div>

      <div className="card span-6">
        <h3 className="card-title">JSON Example</h3>
        <p className="muted">
          Use a top-level array. `isActive` is optional and defaults to `true`.
        </p>
        <pre className="code-block">{importExample}</pre>

        <div className="klist">
          <div className="kitem">
            <span className="kdot" aria-hidden="true" />
            <div>
              <strong>Preview</strong>
              {preview.count
                ? ` Ready to import ${preview.count} question${preview.count === 1 ? '' : 's'}.`
                : ' Paste valid JSON to preview the batch size.'}
            </div>
          </div>
          {preview.categories.map((entry) => (
            <div key={entry.category} className="kitem">
              <span className="kdot" aria-hidden="true" />
              <div>
                <strong>{entry.category}</strong>
                {entry.count} question{entry.count === 1 ? '' : 's'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ImportPage;
