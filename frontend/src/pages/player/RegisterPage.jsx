import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import TextField from '../../components/forms/TextField.jsx';
import {
  registerDefaultValues,
  registerSchema,
} from '../../schemas/auth.schema.js';
import { useAuth } from '../../context/AuthContext.jsx';

function RegisterPage() {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const [apiError, setApiError] = useState('');

  const form = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: registerDefaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = form;

  const onSubmit = async ({ username, password }) => {
    setApiError('');

    try {
      await registerUser(username, password);
      navigate('/player');
    } catch (error) {
      setApiError(error.message || 'Registration failed');
    }
  };

  return (
    <div className="card">
      <h2>Register</h2>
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
            autoComplete="new-password"
          />
          <TextField
            name="confirmPassword"
            label="Confirm password"
            type="password"
            autoComplete="new-password"
          />

          {apiError && <div className="error">{apiError}</div>}

          <button className="btn primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? '...' : 'Register'}
          </button>
        </form>
      </FormProvider>

      <p className="muted small" style={{ marginTop: 12 }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}

export default RegisterPage;
