import { useThemeContext } from "../../../hooks/useThemeContext";
import { ThemeToggleStyled } from "./ThemeToggle.styled";

export const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useThemeContext();

  return (
    <ThemeToggleStyled
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDarkMode}
      $isDarkMode={isDarkMode}
    >
      <span aria-hidden="true">{isDarkMode ? "☀️" : "🌙"}</span>
      {isDarkMode ? "Skift til light mode" : "Skift til dark mode"}
    </ThemeToggleStyled>
  );
};
