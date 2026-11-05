import {Link} from 'react-router'

function Page404() {
    return (
        <div className="page404" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh'}}>
            <h1 style={{fontSize: '100px'}}>404</h1>
            <p style={{fontSize: '40px'}}>Page not found</p>
            <Link to="/" style={{fontSize: '20px'}}>Voltar para a página inicial</Link>
        </div>
    )
}

export default Page404