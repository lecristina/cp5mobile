import * as yup from 'yup';

export const usuarioSchema = yup.object().shape({
  id: yup.number().required('ID é obrigatório'),
  nome: yup.string().required('Nome é obrigatório'),
  email: yup.string().email('Email deve ser válido').required('Email é obrigatório'),
  idade: yup.number().min(0, 'Idade deve ser maior que 0').required('Idade é obrigatória'),
  ativo: yup.boolean().required('Status ativo é obrigatório')
});
