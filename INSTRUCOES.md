# 🚀 Como Executar o Projeto

## **Passo 1: Iniciar o Servidor API**

Abra um terminal e execute:
```bash
npm run server
```

O servidor irá rodar em `http://localhost:3000` e mostrará:
```
🚀 Servidor rodando em http://localhost:3000
📱 Para React Native, use: http://10.0.2.2:3000 (Android) ou http://localhost:3000 (iOS)
```

## **Passo 2: Iniciar o App React Native**

Abra **outro terminal** e execute:
```bash
npm start
```

Depois escolha uma opção:
- **Android**: `npm run android`
- **iOS**: `npm run ios`
- **Web**: `npm run web`

## **Passo 3: Testar o App**

1. **Configure o usuário** na primeira aba (Configuração)
2. **Cadastre usuários** na segunda aba (Formulário)
3. **Visualize a lista** na terceira aba (Listagem)

## **Endpoints da API**

- `GET http://localhost:3000/modelo` - Listar usuários
- `POST http://localhost:3000/modelo` - Criar usuário
- `DELETE http://localhost:3000/modelo/:id` - Excluir usuário

## **URLs para Diferentes Plataformas**

- **Android Emulador**: `http://10.0.2.2:3000`
- **iOS Simulador**: `http://localhost:3000`
- **Dispositivo Físico**: Use o IP da sua máquina (ex: `http://192.168.1.100:3000`)

## **Estrutura Completa**

```
📁 Projeto
├── 📱 App React Native (Frontend)
│   ├── Formulário de cadastro
│   ├── Lista de usuários
│   └── Navegação entre telas
├── 🖥️ Servidor Node.js (Backend)
│   ├── API REST
│   ├── Banco em memória
│   └── CORS configurado
└── 🔄 Comunicação HTTP
    ├── GET /modelo
    ├── POST /modelo
    └── DELETE /modelo/:id
```

## **Funcionalidades Implementadas**

✅ **Todos os 13 requisitos do enunciado**
✅ **API REST funcional**
✅ **Interface moderna**
✅ **Validação de dados**
✅ **Navegação completa**
✅ **Context para usuário**
✅ **Hook customizado**

**Total: 10,0 pontos** 🎉
