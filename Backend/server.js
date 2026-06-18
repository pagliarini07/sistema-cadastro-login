const express = require("express")
const cors = require("cors")
const bcrypt = require("bcryptjs")
const db = require("./database")

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

function emailValido(email) {
  const regex = /^\S+@\S+\.\S+$/
  return regex.test(email)
}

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

app.post("/cadastro", async (req, res) => {
  const { nome, email, senha, confirmarSenha } = req.body

  if (!nome || !email || !senha || !confirmarSenha) {
    return res.status(400).json({
      mensagem: "Todos os campos são obrigatórios."
    })
  }

  if (nome.trim().length < 3) {
    return res.status(400).json({
      mensagem: "O nome deve ter pelo menos 3 caracteres."
    })
  }

  if (!emailValido(email)) {
    return res.status(400).json({
      mensagem: "Informe um e-mail válido."
    })
  }

  if (senha.length < 8) {
    return res.status(400).json({
      mensagem: "A senha deve ter pelo menos 8 caracteres."
    })
  }

  if (senha !== confirmarSenha) {
    return res.status(400).json({
      mensagem: "As senhas não coincidem."
    })
  }

  try {
    const senhaCriptografada = await bcrypt.hash(senha, 10)

    const sql = `
      INSERT INTO usuarios (nome, email, senha)
      VALUES (?, ?, ?)
    `

    db.run(sql, [nome, email, senhaCriptografada], function (erro) {
      if (erro) {
        if (erro.message.includes("UNIQUE")) {
          return res.status(400).json({
            mensagem: "Este e-mail já está cadastrado."
          })
        }

        return res.status(500).json({
          mensagem: "Erro ao cadastrar usuário."
        })
      }

      return res.status(201).json({
        mensagem: "Usuário cadastrado com sucesso!",
        usuario: {
          id: this.lastID,
          nome,
          email
        }
      })
    })
  } catch (erro) {
    return res.status(500).json({
      mensagem: "Erro interno no servidor."
    })
  }
})

app.post("/login", (req, res) => {
  const { email, senha } = req.body

  if (!email || !senha) {
    return res.status(400).json({
      mensagem: "E-mail e senha são obrigatórios."
    })
  }

  if (!emailValido(email)) {
    return res.status(400).json({
      mensagem: "Informe um e-mail válido."
    })
  }

  const sql = "SELECT * FROM usuarios WHERE email = ?"

  db.get(sql, [email], async (erro, usuario) => {
    if (erro) {
      return res.status(500).json({
        mensagem: "Erro ao buscar usuário."
      })
    }

    if (!usuario) {
      return res.status(401).json({
        mensagem: "E-mail ou senha inválidos."
      })
    }

    const senhaCorreta = await bcrypt.compare(senha, usuario.senha)

    if (!senhaCorreta) {
      return res.status(401).json({
        mensagem: "E-mail ou senha inválidos."
      })
    }

    return res.json({
      mensagem: "Login realizado com sucesso!",
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email
      }
    })
  })
})

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})
