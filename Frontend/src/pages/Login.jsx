import { useState } from "react"
import { useForm } from "react-hook-form"
import { Link } from "react-router-dom"
import axios from "axios"

function Login() {
  const [mensagem, setMensagem] = useState("")
  const [tipoMensagem, setTipoMensagem] = useState("")
  const [usuarioLogado, setUsuarioLogado] = useState(null)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  async function fazerLogin(dados) {
    setMensagem("")
    setTipoMensagem("")
    setUsuarioLogado(null)

    try {
      const resposta = await axios.post("http://localhost:3000/login", dados)

      setMensagem(resposta.data.mensagem)
      setTipoMensagem("sucesso")
      setUsuarioLogado(resposta.data.usuario)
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
      <span className="selo-copa">Login • Copa 2026</span>
      <h1>Acesse sua conta</h1>
      <p className="descricao-pagina">
        Faça login para entrar no sistema com um visual especial inspirado no Mundial.
      </p>

      <form onSubmit={handleSubmit(fazerLogin)} className="formulario">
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
              required: "A senha é obrigatória."
            })}
          />
          {errors.senha && <span>{errors.senha.message}</span>}
        </div>

        <button type="submit" className="botao botao-formulario">
          Entrar
        </button>
      </form>

      {mensagem && (
        <p className={`mensagem ${tipoMensagem}`}>
          {mensagem}
        </p>
      )}

      {usuarioLogado && (
        <div className="usuario-logado">
          <h2>Usuário autenticado</h2>
          <p><strong>Nome:</strong> {usuarioLogado.nome}</p>
          <p><strong>E-mail:</strong> {usuarioLogado.email}</p>
        </div>
      )}

      <Link to="/" className="link">
        Voltar para a página inicial
      </Link>
    </div>
  )
}

export default Login
