import { useState } from "react"
import { useForm } from "react-hook-form"
import { Link } from "react-router-dom"
import axios from "axios"

function Cadastro() {
  const [mensagem, setMensagem] = useState("")
  const [tipoMensagem, setTipoMensagem] = useState("")

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors }
  } = useForm()

  const senha = watch("senha")

  async function cadastrarUsuario(dados) {
    setMensagem("")
    setTipoMensagem("")

    try {
      const resposta = await axios.post("http://localhost:3000/cadastro", dados)

      setMensagem(resposta.data.mensagem)
      setTipoMensagem("sucesso")
      reset()
    } catch (erro) {
      if (erro.response) {
        setMensagem(erro.response.data.mensagem)
      } else {
        setMensagem("Erro ao conectar com o servidor.")
      }

      setTipoMensagem("erro")
    }
  }

  return (
    <div className="card">
      <span className="selo-copa">Cadastro • Copa 2026</span>
      <h1>Crie sua conta</h1>
      <p className="descricao-pagina">
        Preencha seus dados para entrar no sistema em clima de Mundial.
      </p>

      <form onSubmit={handleSubmit(cadastrarUsuario)} className="formulario">
        <div className="campo">
          <label>Nome</label>
          <input
            type="text"
            placeholder="Digite seu nome"
            {...register("nome", {
              required: "O nome é obrigatório.",
              minLength: {
                value: 3,
                message: "O nome deve ter pelo menos 3 caracteres."
              }
            })}
          />
          {errors.nome && <span>{errors.nome.message}</span>}
        </div>

        <div className="campo">
          <label>E-mail</label>
          <input
            type="email"
            placeholder="Digite seu e-mail"
            {...register("email", {
              required: "O e-mail é obrigatório.",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Informe um e-mail válido."
              }
            })}
          />
          {errors.email && <span>{errors.email.message}</span>}
        </div>

        <div className="campo">
          <label>Senha</label>
          <input
            type="password"
            placeholder="Digite sua senha"
            {...register("senha", {
              required: "A senha é obrigatória.",
              minLength: {
                value: 8,
                message: "A senha deve ter pelo menos 8 caracteres."
              }
            })}
          />
          {errors.senha && <span>{errors.senha.message}</span>}
        </div>

        <div className="campo">
          <label>Confirmação de senha</label>
          <input
            type="password"
            placeholder="Confirme sua senha"
            {...register("confirmarSenha", {
              required: "A confirmação de senha é obrigatória.",
              validate: (valor) =>
                valor === senha || "As senhas não coincidem."
            })}
          />
          {errors.confirmarSenha && <span>{errors.confirmarSenha.message}</span>}
        </div>

        <button type="submit" className="botao botao-formulario">
          Cadastrar
        </button>
      </form>

      {mensagem && (
        <p className={`mensagem ${tipoMensagem}`}>
          {mensagem}
        </p>
      )}

      <Link to="/" className="link">
        Voltar para a página inicial
      </Link>
    </div>
  )
}

export default Cadastro
