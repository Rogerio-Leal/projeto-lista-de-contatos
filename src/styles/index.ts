import { createGlobalStyle } from 'styled-components'
import styled from 'styled-components'

export const EstiloGlobal = createGlobalStyle`
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Roboto', sans-serif;

  body {
    background-color: #eee;
  }
}
`

export const Container = styled.div`
  max-width: 600px;
  width: 100%;
  margin: 40px auto;
  padding: 0 20px;
`
