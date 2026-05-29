import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import TextField from '../../components/forms/TextField.jsx';
import {
  loginDefaultValues,
  loginSchema,
} from '../../schemas/auth.schema.js';
import { useAuth } from '../../context/AuthContext.jsx';

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [apiError, setApiError] = useState('');

  const redirectTo = location.state?.from?.pathname || '/player';

  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: loginDefaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = form;

  const onSubmit = async ({ username, password }) => {
    setApiError('');

    try {
      await login(username, password);
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setApiError(error.message || 'Login failed');
    }
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <FormProvider {...form}>
        <form onSubmit={handleSubmit(onSubmit)} className="form" noValidate>
          <TextField
            name="username"
            id="login-username"
            label="Username"
            type="text"
            autoComplete="username"
          />
          <TextField
            name="password"
            id="login-password"
            label="Password"
            type="password"
            autoComplete="current-password"
          />

          {apiError && <div className="error">{apiError}</div>}

          <button className="btn primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? '...' : 'Login'}
          </button>
        </form>
      </FormProvider>

      <p className="muted small" style={{ marginTop: 12 }}>
        Need an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default LoginPage;
