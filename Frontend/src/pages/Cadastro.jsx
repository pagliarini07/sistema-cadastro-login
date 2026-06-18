import { Link } from "react-router-dom"

function Cadastro() {
  return (
    <div className="card">
      <h1>Cadastro de Usuário</h1>

      <p>
        Aqui ficará o formulário de cadastro com nome, e-mail, senha e confirmação de senha.
      </p>

      <Link to="/" className="link">
        Voltar para a página inicial
      </Link>
    </div>
  )
}

export default Cadastro
