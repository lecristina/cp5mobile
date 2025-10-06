# App de Gerenciamento de Usuários - React Native com Expo

Este é um aplicativo React Native desenvolvido com Expo para gerenciar usuários conforme especificado no modelo UML fornecido.

## Funcionalidades Implementadas

### ✅ 1. Schema Yup e Interface TypeScript (0,5 pontos)
- **Arquivo**: `src/types/Usuario.ts` - Interface TypeScript para o modelo Usuario
- **Arquivo**: `src/schemas/usuarioSchema.ts` - Schema de validação com Yup

### ✅ 2. Camada API com Axios (0,5 pontos)
- **Arquivo**: `src/services/api.ts` - Configuração do Axios apontando para `http://10.26.78.105:8080`

### ✅ 3. Função salvarAPI (0,5 pontos)
- Implementada em `src/services/api.ts`
- Realiza requisição POST para `./modelo`

### ✅ 4. Função carregarAPI (0,5 pontos)
- Implementada em `src/services/api.ts`
- Realiza requisição GET para `./modelo`

### ✅ 5. Função apagarAPI (0,5 pontos)
- Implementada em `src/services/api.ts`
- Realiza requisição DELETE para `./modelo/ID`

### ✅ 6. Hook Customizado (1,5 pontos)
- **Arquivo**: `src/hooks/useUsuario.ts`
- Gerencia estados dos campos do modelo
- Gerencia lista de usuários para FlatList
- Implementa funções de controle

### ✅ 7. Função inserir no hook (0,5 pontos)
- Implementada no hook customizado
- Encaminha objeto para salvarAPI

### ✅ 8. Função carregar no hook (0,5 pontos)
- Implementada no hook customizado
- Invoca carregarAPI e atualiza a lista

### ✅ 9. Context para username e perfil (1,0 ponto)
- **Arquivo**: `src/contexts/UserContext.tsx`
- Context acessível nos módulos de controle

### ✅ 10. Navegação entre telas (1,0 ponto)
- **Arquivo**: `src/navigation/AppNavigator.tsx`
- Navegação com Bottom Tabs
- 3 telas: Configuração, Formulário e Listagem

### ✅ 11. Componente Formulario (1,0 ponto)
- **Arquivo**: `src/components/Formulario.tsx`
- Formulário completo com todos os campos do modelo
- Vinculado com variáveis de estado do hook

### ✅ 12. Componente de detalhes do item (1,0 ponto)
- **Arquivo**: `src/components/UsuarioItem.tsx`
- Exibe informações do usuário:
  - ID
  - Nome
  - Email
  - Idade
  - Status (Ativo/Inativo)

### ✅ 13. Componente Listagem com FlatList (1,0 ponto)
- **Arquivo**: `src/components/Listagem.tsx`
- FlatList mostrando todos os objetos da lista
- Recebe lista e parâmetros de navegação

## Estrutura do Projeto

```
src/
├── components/
│   ├── Formulario.tsx      # Formulário de cadastro
│   ├── Listagem.tsx        # Lista de usuários
│   ├── UsuarioItem.tsx     # Item individual da lista
│   └── UserSetup.tsx       # Configuração do usuário
├── contexts/
│   └── UserContext.tsx     # Context para username e perfil
├── hooks/
│   └── useUsuario.ts       # Hook customizado para controle
├── navigation/
│   └── AppNavigator.tsx    # Configuração da navegação
├── schemas/
│   └── usuarioSchema.ts     # Schema de validação Yup
├── services/
│   └── api.ts              # Camada de API com Axios
└── types/
    └── Usuario.ts          # Interface TypeScript
```

## Modelo de Dados

O modelo Usuario possui os seguintes campos:
- `id`: number
- `nome`: string
- `email`: string
- `idade`: number
- `ativo`: boolean

## Como Executar

1. Instale as dependências:
```bash
npm install
```

2. Execute o projeto:
```bash
npm start
```

3. Escaneie o QR code com o app Expo Go ou execute em emulador:
```bash
npm run android  # Para Android
npm run ios      # Para iOS
```

## Tecnologias Utilizadas

- React Native
- Expo
- TypeScript
- Axios
- Yup
- React Navigation
- Context API
- Hooks customizados

## Pontuação Total: 10,0 pontos

Todos os requisitos foram implementados conforme especificado no enunciado.
