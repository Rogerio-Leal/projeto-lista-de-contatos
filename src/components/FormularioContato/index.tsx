import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { nanoid } from '@reduxjs/toolkit'
import { RootState } from '../../store'
import {
  addContact,
  editContact,
  setEditingContact
} from '../../store/reducers/contatos'
import * as S from './styles'

const ContactForm = () => {
  const dispatch = useDispatch()
  const editingContact = useSelector(
    (state: RootState) => state.contato.editingContact
  )

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  // Efeito para preencher o form quando entrar em modo de edição
  useEffect(() => {
    if (editingContact) {
      setNome(editingContact.nome)
      setEmail(editingContact.email)
      setTelefone(editingContact.telefone)
    } else {
      setNome('')
      setEmail('')
      setTelefone('')
    }
  }, [editingContact])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (nome.length < 3) {
      alert('O nome deve ter no mínimo 3 caracteres.')
      return
    }

    // Verifica se o telefone está completo (contando parênteses, espaço e hífen dá 15 caracteres)
    if (telefone.length < 15) {
      alert('Por favor, preencha com um telefone válido.')
      return
    }

    const contactData = {
      id: editingContact ? editingContact.id : nanoid(),
      nome,
      email,
      telefone
    }

    if (editingContact) {
      dispatch(editContact(contactData))
    } else {
      dispatch(addContact(contactData))
    }

    // Limpar campos após salvar
    setNome('')
    setEmail('')
    setTelefone('')
  }

  const handleCancel = () => {
    dispatch(setEditingContact(null))
  }

  const formatarTelefone = (valor: string) => {
    return valor
      .replace(/\D/g, '') // Remove tudo o que não é número
      .replace(/(\d{2})(\d)/, '($1) $2') // Coloca parênteses em volta dos dois primeiros dígitos
      .replace(/(\d{5})(\d)/, '$1-$2') // Coloca o hífen após o quinto dígito
      .replace(/(-\d{4})\d+?$/, '$1') // Limita a quantidade de números
  }

  return (
    <S.FormContainer onSubmit={handleSubmit}>
      <S.Title>{editingContact ? 'Editar Contato' : 'Novo Contato'}</S.Title>

      <S.FormGroup>
        <label>Nome Completo</label>
        <input
          type="text"
          minLength={3}
          placeholder="Digite o nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
      </S.FormGroup>

      <S.FormGroup>
        <label>E-mail</label>
        <input
          type="email"
          placeholder="exemplo@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </S.FormGroup>

      <S.FormGroup>
        <label>Telefone</label>
        <input
          type="tel"
          placeholder="(00) 00000-0000"
          value={telefone}
          onChange={(e) => setTelefone(formatarTelefone(e.target.value))}
          required
        />
      </S.FormGroup>

      <S.ButtonContainer>
        <S.Button type="submit">
          {editingContact ? 'Salvar Alterações' : 'Adicionar Contato'}
        </S.Button>

        {editingContact && (
          <S.Button type="button" variant="cancel" onClick={handleCancel}>
            Cancelar
          </S.Button>
        )}
      </S.ButtonContainer>
    </S.FormContainer>
  )
}

export default ContactForm
