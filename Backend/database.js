const sqlite3 = require("sqlite3").verbose()

const db = new sqlite3.Database("./database.sqlite", (erro) => {
  if (erro) {
    console.error("Erro ao conectar ao banco de dados:", erro.message)
    return
  }

  console.log("Conectado ao banco de dados SQLite.")
})

db.run(`
  CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    senha TEXT NOT NULL,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`)

module.exports = db
