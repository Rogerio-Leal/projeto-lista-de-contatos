import { createSlice, PayloadAction } from '@reduxjs/toolkit'

// Definindo o tipo do Contato (como você preferiu, usando type)
export type Contact = {
  id: string
  nome: string
  email: string
  telefone: string
}

type ContactsState = {
  items: Contact[]
  editingContact: Contact | null
}

const initialState: ContactsState = {
  items: [],
  editingContact: null
}

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact: (state, action: PayloadAction<Contact>) => {
      state.items.push(action.payload)
    },
    removeContact: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((c) => c.id !== action.payload)
    },
    editContact: (state, action: PayloadAction<Contact>) => {
      const index = state.items.findIndex((c) => c.id === action.payload.id)
      if (index !== -1) {
        state.items[index] = action.payload
      }
      state.editingContact = null
    },
    setEditingContact: (state, action: PayloadAction<Contact | null>) => {
      state.editingContact = action.payload
    }
  }
})

export const { addContact, removeContact, editContact, setEditingContact } =
  contactsSlice.actions

// É ESSE "export default" que vira o "contactsReducer" lá no Store!
export default contactsSlice.reducer
