import { Sun, Moon, Code2 } from "lucide-react";

export default function Header({ theme, toggleTheme }) {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__brand">
          <Code2 className="header__brand-icon" />
          <span>GitPulse</span>
          <span className="header__badge">Task 2 • REST API</span>
        </div>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? (
            <>
              <Sun size={15} />
              <span>Light</span>
            </>
          ) : (
            <>
              <Moon size={15} />
              <span>Dark</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
