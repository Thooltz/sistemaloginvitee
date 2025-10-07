import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  backdrop-filter: blur(4px);
`;

export const Container = styled.div`
  background: #fff;
  color: #000;
  padding: 2rem;
  border-radius: 16px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.2);
  animation: fadeIn 0.2s ease;

  h2 {
    text-align: center;
    margin-bottom: 1.5rem;
    font-weight: 700;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
  }

  label {
    font-size: 0.9rem;
    font-weight: 600;
  }

  input,
  textarea {
    width: 100%;
    padding: 0.7rem;
    border-radius: 8px;
    border: none;
    background: #0e1625;
    color: #fff;
  }

  textarea {
    min-height: 80px;
    resize: none;
  }

  .buttons {
    display: flex;
    justify-content: space-between;
    margin-top: 1rem;
  }

  button {
    flex: 1;
    margin: 0 0.3rem;
    background: #0066ff;
    color: #fff;
    font-weight: 600;
    border: none;
    border-radius: 8px;
    padding: 0.7rem;
    cursor: pointer;
    transition: 0.2s;
  }

  button.cancel {
    background: #0077ff;
  }

  button:hover {
    opacity: 0.9;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
