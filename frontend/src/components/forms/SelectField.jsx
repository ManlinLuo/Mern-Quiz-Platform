import { useFormContext } from 'react-hook-form';
import FormField from './FormField.jsx';
import getFieldError from './getFieldError.js';

function getFieldId(name, id) {
  if (id) {
    return id;
  }

  return name.replace(/[.[\]]+/g, '-').replace(/^-|-$/g, '');
}

function SelectField({ name, id, label, hint, options, placeholder, ...props }) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const fieldId = getFieldId(name, id);
  const error = getFieldError(errors, name)?.message;

  return (
    <FormField htmlFor={fieldId} label={label} hint={hint} error={error}>
      <select id={fieldId} {...props} {...register(name)}>
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((option) => {
          const normalizedOption =
            typeof option === 'string' ? { label: option, value: option } : option;

          return (
            <option key={normalizedOption.value} value={normalizedOption.value}>
              {normalizedOption.label}
            </option>
          );
        })}
      </select>
    </FormField>
  );
}

export default SelectField;
