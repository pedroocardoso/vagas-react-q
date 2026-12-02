import { Link } from "react-router";

function Header(){
    return (
         <header>
            <h1>OpenBoard</h1>
            <div>
                <a id="testelink" href="https://google.com">Entrar</a>
                <Link to="/publicar-vaga" className="btn">Publicar Vaga - $299</Link>
            </div>
        </header>
    )
}

export default Header;
