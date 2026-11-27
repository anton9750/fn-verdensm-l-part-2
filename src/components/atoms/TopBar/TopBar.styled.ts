import styled from "styled-components";
import { contentWidth } from "../../../styles/mixins";

export const TopBarStyled = styled.div`
  height: ${({ theme }) => theme.sizes.topBarHeight};
  background-color: ${({ theme }) => theme.colors.accent};
`;

export const TopBarContent = styled.div`
  ${contentWidth}
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: 100%;
`;
