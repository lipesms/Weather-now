import styled from "styled-components";

import { colors } from "../../styles";

export const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1.5rem;
`

export const Units = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: .5rem;

  padding: .5rem 1rem;
  background-color: ${colors.neutral800};
  border-radius: 5px;

  cursor: pointer;

  p {

  }
`
