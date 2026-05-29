function getFieldError(errors, name) {
  return name
    .split('.')
    .filter(Boolean)
    .reduce((current, key) => current?.[key], errors);
}

export default getFieldError;
