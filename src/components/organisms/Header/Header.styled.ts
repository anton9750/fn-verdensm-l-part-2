import styled from "styled-components";
import { contentWidth, media } from "../../../styles/mixins";

export const HeaderStyled = styled.header`
  position: relative;
  z-index: 5;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: 0 3px 16px rgba(12, 45, 37, 0.06);
  transition: background-color 240ms ease, border-color 240ms ease;
`;

export const HeaderRowStyled = styled.div`
  ${contentWidth}
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.m};
  min-height: 135px;

  img {
    display: block;
    height: ${({ theme }) => theme.sizes.headerLogoHeight};
    width: auto;
  }

  ${media("desktop")} {
    flex-direction: column;
    justify-content: center;
    gap: ${({ theme }) => theme.spacing.s};
    padding-top: ${({ theme }) => theme.spacing.s};
    padding-bottom: ${({ theme }) => theme.spacing.s};
  }

  ${media("mobile")} {
    min-height: 0;

    img {
      height: ${({ theme }) => theme.sizes.headerLogoHeightSmall};
    }
  }
`;
