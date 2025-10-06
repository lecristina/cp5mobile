import { useState, useEffect } from 'react';
import { Usuario } from '../types/Usuario';
import { salvarAPI, carregarAPI, apagarAPI } from '../services/api';

export const useUsuario = () => {
  const [id, setId] = useState<number>(0);
  const [nome, setNome] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [idade, setIdade] = useState<number>(0);
  const [ativo, setAtivo] = useState<boolean>(true);
  const [lista, setLista] = useState<Usuario[]>([]);

  useEffect(() => {
    carregar();
  }, []);

  const limparCampos = () => {
    setId(0);
    setNome('');
    setEmail('');
    setIdade(0);
    setAtivo(true);
  };

  const inserir = async () => {
    try {
      const usuario: Usuario = {
        id,
        nome,
        email,
        idade,
        ativo
      };
      
      await salvarAPI(usuario);
      limparCampos();
      await carregar();
    } catch (error) {
      console.error('Erro ao inserir usuário:', error);
      throw error;
    }
  };

  const carregar = async () => {
    try {
      const usuarios = await carregarAPI();
      setLista(usuarios);
    } catch (error) {
      console.error('Erro ao carregar usuários:', error);
      throw error;
    }
  };

  const apagar = async (idUsuario: number) => {
    try {
      await apagarAPI(idUsuario);
      await carregar();
    } catch (error) {
      console.error('Erro ao apagar usuário:', error);
      throw error;
    }
  };

  return {
    id,
    setId,
    nome,
    setNome,
    email,
    setEmail,
    idade,
    setIdade,
    ativo,
    setAtivo,
    lista,
    inserir,
    carregar,
    apagar,
    limparCampos
  };
};
