function ErrorAlert({ message }) {
  if (!message) {
    return null;
  }

  return (
    <div className="error-alert" role="alert">
      {message}
    </div>
  );
}

export default ErrorAlert;
