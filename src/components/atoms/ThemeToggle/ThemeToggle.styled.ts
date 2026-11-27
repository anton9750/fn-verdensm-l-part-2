import styled from "styled-components";
import type { ThemeToggleStyledProps } from "./ThemeToggle.types";

export const ThemeToggleStyled = styled.button<ThemeToggleStyledProps>`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  min-height: 28px;
  padding: 0.3rem 0.75rem;
  border: 1px solid ${({ theme }) => theme.colors.white}55;
  border-radius: 999px;
  background-color: ${({ theme }) => theme.colors.buttonBackground};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: ${({ theme }) => theme.shadows.button};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.white};
    outline-offset: 3px;
  }

`;
