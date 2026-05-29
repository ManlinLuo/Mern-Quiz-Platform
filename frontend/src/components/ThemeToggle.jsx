import { useTheme } from '../context/ThemeContext.jsx';

function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      className="btn theme-toggle"
      type="button"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggleTheme}
    >
      {isDark ? 'Light mode' : 'Dark mode'}
    </button>
  );
}

export default ThemeToggle;
