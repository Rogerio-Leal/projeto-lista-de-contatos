import styled from 'styled-components'

export const ListContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin-top: 24px;
`

export const ContactCard = styled.div`
  background-color: #fff;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #edf2f7;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }
`

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  h3 {
    display: flex;
    align-items: center;
    color: #1a202c;
    margin: 0;
  }

  p {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #718096;
    font-size: 0.9rem;
  }

  svg {
    color: #a0aec0;
  }
`

export const Actions = styled.div`
  display: flex;
  gap: 12px;

  button {
    background: transparent;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 6px;
    border-radius: 6px;
    transition: all 0.2s;

    &.edit {
      color: #3182ce;
      &:hover {
        background: #ebf8ff;
      }
    }

    &.delete {
      color: #e53e3e;
      &:hover {
        background: #fff5f5;
      }
    }
  }
`

export const Counter = styled.p`
  font-weight: bold;
  color: #4a5568;
  margin-bottom: 16px;
`
