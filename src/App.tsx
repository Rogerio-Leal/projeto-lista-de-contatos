import { Provider } from 'react-redux'
import { Container, EstiloGlobal } from './styles'
import ContactForm from './components/FormularioContato'
import store from './store'
import ContactList from './components/ContactList'

function App() {
  return (
    <Provider store={store}>
      <EstiloGlobal />
      <Container>
        <ContactForm />
        <ContactList />
      </Container>
    </Provider>
  )
}

export default App
