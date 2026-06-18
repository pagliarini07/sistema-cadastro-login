const express = require("express")
const cors = require("cors")
const db = require("./database")

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.json({
    mensagem: "API do sistema de cadastro e login funcionando!"
  })
})

app.get("/usuarios", (req, res) => {
  const sql = "SELECT id, nome, email, criado_em FROM usuarios"

  db.all(sql, [], (erro, usuarios) => {
    if (erro) {
      return res.status(500).json({
        mensagem: "Erro ao buscar usuários."
      })
    }

    return res.json(usuarios)
  })
})

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})
