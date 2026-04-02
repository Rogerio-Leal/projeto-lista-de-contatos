import { configureStore } from '@reduxjs/toolkit'
import contatosReducer from '../store/reducers/contatos'

export const store = configureStore({
  reducer: {
    contato: contatosReducer
  }
})

export type RootState = ReturnType<typeof store.getState>
export default store
