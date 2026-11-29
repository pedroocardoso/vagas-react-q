import { useState } from "react"
import { useNavigate } from "react-router"
import loginBG from "../assets/loginBG.webp"
import "../styles/login.css"

function Login() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    return (
        <div className="divPrincipal">
            <img src={loginBG} alt="" />
            <div className="divForm">
                <div className="loginLogo">
                    <span className="loginIcon"><i className="fa-solid fa-briefcase"></i></span>
                    <h1 className="logoTitulo">Sistema de Vagas</h1>
                    <h4 className="logoSubtitulo">Conectando talentos e oportunidades</h4>
                </div>

                <form className="loginForm" onSubmit={(e) => {
                    e.preventDefault();
                    console.log(email, password);
                    navigate('/home');
                }}>
                    <div className="campo">
                        <label htmlFor="email">E-mail</label>
                        <div className="campoInput">
                            <i className="fa-solid fa-envelope"></i>
                            <input
                                required
                                type="email"
                                id="email"
                                placeholder="seu@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="campo">
                        <label htmlFor="password">Senha</label>
                        <div className="campoInput">
                            <i className="fa-solid fa-lock"></i>
                            <input
                                required
                                type="password"
                                id="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>
                    <button className="btnLogin" type="submit">Entrar</button>
                </form>
            </div>
        </div>
        
    )
}

export default Login