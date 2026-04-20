const express = require('express');
const { inicializarBanco } = require('./database');
const app = express();

app.use(express.json());
app.use(express.static('public')); // Serve o front-end funcional [cite: 46]

let db;

inicializarBanco().then(database => {
    db = database;
    app.listen(3000, () => console.log(`Servidor rodando em http://localhost:3000`));
});

// Enviar Recado: Adaptado para acesso via celular ou totens [cite: 14]
app.post('/api/mural', async (req, res) => {
    const { autor, dest_nome, dest_sobrenome, dest_idade, mensagem, tipo } = req.body;
    try {
        await db.run(
            `INSERT INTO mural (autor, dest_nome, dest_sobrenome, dest_idade, mensagem, tipo) 
             VALUES (?, ?, ?, ?, ?, ?)`,
            [autor, dest_nome, dest_sobrenome, dest_idade, mensagem, tipo]
        );
        res.status(201).json({ success: true });
    } catch (error) {
        res.status(500).json({ error: "Erro ao salvar informações[cite: 10]." });
    }
});

// Busca Refinada: Resolve o problema de dados incompletos [cite: 32, 33]
app.get('/api/mural/buscar', async (req, res) => {
    const { nome, sobrenome, idade } = req.query;
    const query = `
        SELECT * FROM mural 
        WHERE dest_nome LIKE ? AND dest_sobrenome LIKE ? 
        AND (dest_idade = ? OR ? = '') AND tipo = 'pessoal'
        ORDER BY data_envio DESC`;
    const resultados = await db.all(query, [`%${nome}%`, `%${sobrenome}%`, idade, idade]);
    res.json(resultados);
});

// Avisos da Comunidade: Centraliza informações úteis no topo [cite: 9, 10]
app.get('/api/mural/comunidade', async (req, res) => {
    const avisos = await db.all(`SELECT * FROM mural WHERE tipo = 'comunidade' ORDER BY data_envio DESC`);
    res.json(avisos);
});