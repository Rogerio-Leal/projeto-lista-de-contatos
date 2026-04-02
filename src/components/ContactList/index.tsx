import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store'
import {
  Contact,
  removeContact,
  setEditingContact
} from '../../store/reducers/contatos'
import { Mail, Phone, User, Pencil, Trash2 } from 'lucide-react'
import * as S from './styles'

// Ícones simples usando emojis (você pode trocar por react-icons depois)
const ContactList = () => {
  const dispatch = useDispatch()
  const contacts = useSelector(
    (state: RootState) => state.contato.items as Contact[]
  )

  const handleRemove = (id: string) => {
    if (window.confirm('Tem certeza que deseja remover este contato?')) {
      dispatch(removeContact(id))
    }
  }

  return (
    <section>
      <S.Counter>Total de contatos: {contacts.length}</S.Counter>

      <S.ListContainer>
        {contacts.length > 0 ? (
          contacts.map((contact) => (
            <S.ContactCard key={contact.id}>
              <S.Info>
                <h3>
                  <User size={18} style={{ marginRight: 8 }} /> {contact.nome}
                </h3>
                <p>
                  <Mail size={16} /> {contact.email}
                </p>
                <p>
                  <Phone size={16} /> {contact.telefone}
                </p>
              </S.Info>

              <S.Actions>
                <button
                  className="edit"
                  title="Editar"
                  onClick={() => dispatch(setEditingContact(contact))}
                >
                  <Pencil size={20} />
                </button>
                <button
                  className="delete"
                  title="Excluir"
                  onClick={() => handleRemove(contact.id)}
                >
                  <Trash2 size={20} />
                </button>
              </S.Actions>
            </S.ContactCard>
          ))
        ) : (
          <S.ContactCard style={{ justifyContent: 'center', color: '#a0aec0' }}>
            Nenhum contato cadastrado. Adicione um novo contato acima.
          </S.ContactCard>
        )}
      </S.ListContainer>
    </section>
  )
}

export default ContactList
