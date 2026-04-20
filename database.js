const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

async function inicializarBanco() {
    const db = await open({
        filename: './database_reencontro.db',
        driver: sqlite3.Database
    });

    // Tabela organizada para evitar dados desencontrados ou incompletos [cite: 32]
    await db.exec(`
        CREATE TABLE IF NOT EXISTS mural (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            autor TEXT,
            dest_nome TEXT,
            dest_sobrenome TEXT,
            dest_idade INTEGER,
            mensagem TEXT,
            tipo TEXT, -- 'pessoal' ou 'comunidade'
            data_envio DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
    console.log("Banco de Dados SQLite inicializado[cite: 48].");
    return db;
}

module.exports = { inicializarBanco };