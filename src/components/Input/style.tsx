import styled from "styled-components";

export const Input = styled.input`
  outline: none;
  padding: 16px 20px;
  width: 100%;
  border-radius: 5px;
  font-size: 16px;

  background-color: #f0f2f5;
  border: none;

  color: #000; /* deixa o texto digitado em preto */

  &::placeholder {
    color: #888; /* opcional: muda a cor do placeholder */
  }
`;
