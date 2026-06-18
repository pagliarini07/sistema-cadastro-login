import { Link } from "react-router-dom"

function Home() {
  return (
    <div className="card card-home">
      <span className="selo-copa">Edição Especial • Copa 2026</span>

      <h1>Sistema de Cadastro e Login</h1>

      <p>
        Entre no clima da Copa do Mundo de 2026. Cadastre-se e faça login em uma
        interface temática inspirada no maior evento do futebol mundial.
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
