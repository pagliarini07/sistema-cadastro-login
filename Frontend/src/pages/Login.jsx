import { Link } from "react-router-dom"

function Login() {
  return (
    <div className="card">
      <h1>Login</h1>

      <p>
        Aqui ficará o formulário de autenticação com e-mail e senha.
      </p>

      <Link to="/" className="link">
        Voltar para a página inicial
      </Link>
    </div>
  )
}

export default Login
