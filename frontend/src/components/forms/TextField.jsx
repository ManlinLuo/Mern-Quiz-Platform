import { useFormContext } from 'react-hook-form';
import FormField from './FormField.jsx';
import getFieldError from './getFieldError.js';

function getFieldId(name, id) {
  if (id) {
    return id;
  }

  return name.replace(/[.[\]]+/g, '-').replace(/^-|-$/g, '');
}

function TextField({ name, id, label, hint, multiline = false, rows = 4, ...props }) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const fieldId = getFieldId(name, id);
  const error = getFieldError(errors, name)?.message;

  return (
    <FormField htmlFor={fieldId} label={label} hint={hint} error={error}>
      {multiline ? (
        <textarea id={fieldId} rows={rows} {...props} {...register(name)} />
      ) : (
        <input id={fieldId} {...props} {...register(name)} />
      )}
    </FormField>
  );
}

export default TextField;
