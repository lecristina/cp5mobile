const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(cors({
  origin: ['http://localhost:8081', 'http://localhost:8082', 'http://localhost:3000'],
  credentials: true
}));
app.use(bodyParser.json());
let usuarios = [
  {
    id: 1,
    nome: 'João Silva',
    email: 'joao@email.com',
    idade: 30,
    ativo: true
  },
  {
    id: 2,
    nome: 'Maria Santos',
    email: 'maria@email.com',
    idade: 25,
    ativo: false
  }
];

let nextId = 3;

app.get('/modelo', (req, res) => {
  console.log('GET /modelo - Retornando usuários:', usuarios.length);
  res.json(usuarios);
});

app.post('/modelo', (req, res) => {
  const novoUsuario = req.body;
  console.log('POST /modelo - Criando usuário:', novoUsuario);
  
  if (!novoUsuario.id || novoUsuario.id === 0) {
    novoUsuario.id = nextId++;
  }
  
  usuarios.push(novoUsuario);
  res.status(201).json(novoUsuario);
});

app.delete('/modelo/:id', (req, res) => {
  const id = parseInt(req.params.id);
  console.log('DELETE /modelo/' + id + ' - Excluindo usuário');
  console.log('Usuários antes da exclusão:', usuarios.length);
  
  const index = usuarios.findIndex(u => u.id === id);
  console.log('Índice encontrado:', index);
  
  if (index !== -1) {
    const usuarioRemovido = usuarios[index];
    usuarios.splice(index, 1);
    console.log('Usuário removido:', usuarioRemovido.nome);
    console.log('Usuários após exclusão:', usuarios.length);
    res.status(200).json({ message: 'Usuário excluído com sucesso' });
  } else {
    console.log('Usuário não encontrado com ID:', id);
    res.status(404).json({ message: 'Usuário não encontrado' });
  }
});

app.get('/', (req, res) => {
  res.json({ 
    message: 'API de Usuários funcionando!',
    endpoints: [
      'GET /modelo - Listar usuários',
      'POST /modelo - Criar usuário',
      'DELETE /modelo/:id - Excluir usuário'
    ]
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📱 Para React Native, use: http://10.0.2.2:${PORT} (Android) ou http://localhost:${PORT} (iOS)`);
});
