# Gerenciador de Tarefas Neo-Brutalista

Um gerenciador de tarefas minimalista com design neo-brutalista, implementado em HTML, CSS e JavaScript vanilla.

## Como Executar o App

1. Clone este repositório:
```bash
git clone https://github.com/seu-usuario/gerenciador-tarefas
cd gerenciador-tarefas
```

2. Abra o arquivo `index.html` em qualquer navegador moderno

3. Para funcionalidade completa com servidor (opcional), execute o servidor Node.js:
```bash
node server.js
```

## Exemplo de Servidor Node/Express com CORS

```javascript
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// Configuração do CORS
app.use(cors({
    origin: '*',
    methods: ['POST'],
    allowedHeaders: ['Content-Type', 'Accept']
}));

// Middleware para JSON
app.use(express.json());

// Rota POST para tarefas
app.post('/tarefas', (req, res) => {
    const tarefa = req.body;
    console.log('Nova tarefa recebida:', tarefa);
    res.status(201).json({ message: 'Tarefa recebida com sucesso!' });
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
```

## Diagramas

### Diagrama de Caso de Uso

```mermaid
graph TD
    U[Usuário] -->|Criar| C[Criar Tarefa]
    U -->|Listar| L[Listar Tarefas]
    U -->|Editar| E[Editar Tarefa]
    U -->|Deletar| D[Deletar Tarefa]
    U -->|Filtrar| F[Filtrar Tarefas]
    U -->|Buscar| B[Buscar Tarefas]
    U -->|Concluir| M[Marcar como Concluída]
    C -->|Salvar| S[Storage]
    L -->|Recuperar| S
    E -->|Atualizar| S
    D -->|Remover| S
    F -->|Consultar| S
    B -->|Consultar| S
    M -->|Atualizar| S
```

### Diagrama de Classes

```mermaid
classDiagram
    class GerenciadorTarefas {
        -tarefas: Array
        -filtroAtual: string
        -termoBusca: string
        +constructor()
        +inicializarEventos()
        +mostrarMensagem(texto, tipo)
        +salvarTarefa()
        +editarTarefa(id)
        +alternarConclusao(id)
        +removerTarefa(id)
        +filtrarTarefas()
        +renderizarTarefas()
    }
    
    class Tarefa {
        +id: string
        +titulo: string
        +descricao: string
        +prioridade: string
        +concluida: boolean
        +timestamp: number
    }

    GerenciadorTarefas "1" --> "*" Tarefa
```

## Instruções para GitHub

1. Inicialize um novo repositório:
```bash
git init
```

2. Adicione os arquivos:
```bash
git add .
```

3. Faça o commit inicial:
```bash
git commit -m "Implementação inicial do gerenciador de tarefas"
```

4. Crie um novo repositório no GitHub

5. Adicione o remote e faça push:
```bash
git remote add origin https://github.com/seu-usuario/gerenciador-tarefas.git
git branch -M main
git push -u origin main
```

## Exemplos de Payload e Cabeçalhos

### Requisição POST para criar tarefa

**URL**: `http://localhost:3000/tarefas`

**Headers**:
```
Content-Type: application/json
Accept: application/json
```

**Payload**:
```json
{
    "id": "1699637458943",
    "titulo": "Exemplo de Tarefa",
    "descricao": "Descrição da tarefa de exemplo",
    "prioridade": "media",
    "concluida": false,
    "timestamp": 1699637458943
}
```

**Resposta de Sucesso**:
```json
{
    "message": "Tarefa recebida com sucesso!"
}
```

## Critérios de Aceitação

- [x] CRUD completo funcionando com localStorage
- [x] Interface neo-brutalista responsiva
- [x] Validação de campos obrigatórios
- [x] Filtros funcionando (todas/ativas/concluídas)
- [x] Busca por título implementada
- [x] Proteção contra XSS implementada
- [x] POST para API implementado com tratamento offline
- [x] Sem dependências externas
- [x] Código comentado e organizado
- [x] Interface intuitiva e acessível