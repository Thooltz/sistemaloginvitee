import styled from "styled-components";

export const Container = styled.div`
  min-height: 100vh;
  background: radial-gradient(1200px 600px at 40% -10%, #0c1730 0%, #0a1224 45%, #0a0f1a 100%);
  color: #e9eef7;
`;

export const Shell = styled.div`
  width: 100%;
  max-width: 920px;
  margin: 0 auto;
  padding: 32px 16px;
`;

export const Hero = styled.header`
  text-align: center;

  h1 {
    font-weight: 800;
    letter-spacing: 0.4px;
    font-size: clamp(1.6rem, 2.5vw, 2.2rem);
    margin: 0 0 6px;
  }
`;

export const Subtitle = styled.p`
  opacity: 0.8;
  margin: 0 0 16px;
  font-size: clamp(0.9rem, 1.5vw, 1rem);
`;

export const Actions = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  margin: 12px 0 20px;

  & > * {
    width: auto !important;
    min-width: 170px;
  }
`;

export const Card = styled.section`
  background: rgba(9, 14, 26, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 14px;
  padding: 16px;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.25);
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: space-between;

  h2 {
    margin: 0;
    font-size: 1.1rem;
  }

  & > *:last-child {
    width: auto !important;
    min-width: 150px;
  }
`;

export const List = styled.div`
  margin-top: 12px;
  display: grid;
  gap: 12px;
`;

export const Row = styled.div`
  background: rgba(10, 16, 29, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  padding: 14px;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 12px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const RowLeft = styled.div``;

export const ItemTitle = styled.div`
  font-weight: 700;
  margin-bottom: 4px;
`;

export const ItemDesc = styled.div`
  opacity: 0.85;
  font-size: 0.95rem;
`;

export const RowRight = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
`;

export const RowActions = styled.div`
  display: flex;
  gap: 10px;

  & > * {
    width: auto !important;
    min-width: 110px;
  }
`;

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #0e4a66;
  color: #d6f0ff;
  border-radius: 999px;
  padding: 6px 10px;
  font-size: 0.85rem;
  font-weight: 700;

  &::before {
    content: "•";
    font-size: 1rem;
    line-height: 1;
  }
`;

export const BadgesRow = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 8px;
`;


export const Empty = styled.div`
  text-align: center;
  padding: 40px 0;
  color: #cdd4e1;

  .icon {
    font-size: 2rem;
    margin-bottom: 12px;
  }

  h3 {
    margin: 8px 0 4px;
    font-weight: 700;
  }

  p {
    opacity: 0.8;
    margin-bottom: 14px;
  }
`;
