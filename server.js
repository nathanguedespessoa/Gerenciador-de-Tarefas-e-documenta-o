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