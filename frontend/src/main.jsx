import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { QuizProvider } from './context/QuizContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import './styles/app.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <QuizProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </QuizProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>,
);
