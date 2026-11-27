import { ThemeToggle } from "../ThemeToggle/ThemeToggle";
import { TopBarStyled, TopBarContent } from "./TopBar.styled";

export const TopBar = () => {
  return (
    <TopBarStyled>
      <TopBarContent>
        <ThemeToggle />
      </TopBarContent>
    </TopBarStyled>
  );
};
