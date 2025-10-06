import axios from 'axios';
import { Usuario } from '../types/Usuario';

const getBaseURL = () => {
  if (typeof window !== 'undefined') {
    return 'http://localhost:3000';
  }
  return 'http://localhost:3000';
};

const api = axios.create({
  baseURL: getBaseURL(),
  timeout: 10000,
});

export const salvarAPI = async (usuario: Usuario): Promise<Usuario> => {
  try {
    const response = await api.post('./modelo', usuario);
    return response.data;
  } catch (error) {
    console.error('Erro ao salvar usuário:', error);
    throw error;
  }
};

export const carregarAPI = async (): Promise<Usuario[]> => {
  try {
    const response = await api.get('./modelo');
    return response.data;
  } catch (error) {
    console.error('Erro ao carregar usuários:', error);
    throw error;
  }
};

export const apagarAPI = async (id: number): Promise<void> => {
  try {
    await api.delete(`./modelo/${id}`);
  } catch (error) {
    console.error('Erro ao apagar usuário:', error);
    throw error;
  }
};

export default api;
