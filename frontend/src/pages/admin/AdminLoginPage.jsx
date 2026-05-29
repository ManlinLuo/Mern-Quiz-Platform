import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import ErrorAlert from '../../components/ErrorAlert.jsx';
import TextField from '../../components/forms/TextField.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { loginDefaultValues, loginSchema } from '../../schemas/auth.schema.js';

function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user, login, logout } = useAuth();
  const [apiError, setApiError] = useState('');
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: loginDefaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = form;

  const redirectTo = location.state?.from?.pathname || '/admin';

  if (isAuthenticated && user?.role === 'admin') {
    return <Navigate to={redirectTo} replace />;
  }

  const onSubmit = async ({ username, password }) => {
    setApiError('');

    try {
      const data = await login(username, password);

      if (data.user?.role !== 'admin') {
        logout();
        setApiError('This account does not have admin access');
        return;
      }

      navigate(redirectTo, { replace: true });
    } catch (error) {
      setApiError(error.message || 'Admin login failed');
    }
  };

  return (
    <div className="card">
      <h2>Admin Login</h2>
      <p className="muted">
        Sign in with an administrator account to manage questions and imports.
      </p>
      <FormProvider {...form}>
        <form onSubmit={handleSubmit(onSubmit)} className="form" noValidate>
          <TextField
            name="username"
            label="Username"
            type="text"
            autoComplete="username"
          />
          <TextField
            name="password"
            label="Password"
            type="password"
            autoComplete="current-password"
          />

          <ErrorAlert message={apiError} />

          <button className="btn primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? '...' : 'Login as admin'}
          </button>
        </form>
      </FormProvider>

      <p className="muted small" style={{ marginTop: 12 }}>
        Need a player account instead? <Link to="/login">Player login</Link>
      </p>
    </div>
  );
}

export default AdminLoginPage;
