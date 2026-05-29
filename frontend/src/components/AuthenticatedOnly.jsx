import { useAuth } from '../context/AuthContext.jsx';

function AuthenticatedOnly({ children }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return null;
  }

  return children;
}

export default AuthenticatedOnly;
