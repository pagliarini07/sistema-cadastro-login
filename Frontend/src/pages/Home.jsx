import { Link } from "react-router-dom"

function Home() {
  return (
    <div className="card">
      <h1>Sistema de Cadastro e Login</h1>

      <p>
        Aplicação desenvolvida com React no frontend e Node.js, Express e SQLite no backend.
      </p>

      <div className="botoes">
        <Link to="/cadastro" className="botao">
          Criar conta
        </Link>

        <Link to="/login" className="botao botao-secundario">
          Fazer login
        </Link>
      </div>
    </div>
  )
}

export default Home
