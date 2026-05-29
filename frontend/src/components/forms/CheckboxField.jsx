import { useFormContext } from 'react-hook-form';
import getFieldError from './getFieldError.js';

function getFieldId(name, id) {
  if (id) {
    return id;
  }

  return name.replace(/[.[\]]+/g, '-').replace(/^-|-$/g, '');
}

function CheckboxField({ name, id, label, hint, ...props }) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const fieldId = getFieldId(name, id);
  const error = getFieldError(errors, name)?.message;

  return (
    <div className="form-field">
      <label htmlFor={fieldId} className="checkbox-field">
        <input
          id={fieldId}
          type="checkbox"
          className="checkbox-input"
          {...props}
          {...register(name)}
        />
        <span>{label}</span>
      </label>
      {hint ? <span className="form-hint">{hint}</span> : null}
      {error ? <div className="error form-error">{error}</div> : null}
    </div>
  );
}

export default CheckboxField;
