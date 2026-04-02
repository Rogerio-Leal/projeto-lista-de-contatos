import styled from 'styled-components'

export const FormContainer = styled.form`
  background-color: #fff;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 32px;
`

export const Title = styled.h2`
  margin-bottom: 24px;
  color: #1a202c;
  font-size: 1.5rem;
`

export const FormGroup = styled.div`
  margin-bottom: 16px;

  label {
    display: block;
    margin-bottom: 8px;
    font-weight: bold;
    color: #4a5568;
  }

  input {
    width: 100%;
    padding: 12px;
    border: 1px solid #cbd5e0;
    border-radius: 6px;
    font-size: 1rem;

    &:focus {
      outline: none;
      border-color: #3182ce;
    }
  }
`

export const ButtonContainer = styled.div`
  display: flex;
  gap: 12px;
`

export const Button = styled.button<{ variant?: 'primary' | 'cancel' }>`
  flex: 1;
  padding: 12px;
  border-radius: 6px;
  font-weight: bold;
  font-size: 1rem;
  transition: background 0.2s;

  background-color: ${(props) =>
    props.variant === 'cancel' ? '#fff' : '#2563eb'};
  color: ${(props) => (props.variant === 'cancel' ? '#4a5568' : '#fff')};
  border: ${(props) =>
    props.variant === 'cancel' ? '1px solid #cbd5e0' : 'none'};

  &:hover {
    filter: brightness(0.9);
  }
`
