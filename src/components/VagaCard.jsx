import { Link } from "react-router";

function VagaCard ({
    id,
    empresa,
    cargo,
    salario,
    modelo,
    area,
    tipo,
    localizacao,
    publicada,
}) {
    const inicial = empresa.charAt(0).toUpperCase();

    return(
         <div className="card">
                <div className="card__avatar">
                    {inicial}
                </div>
                <div className="card__text">
                    <p>{empresa} · {localizacao}</p>
                    <h3 className="card__title">{cargo}</h3>
                    <span className="card__badge">{salario}</span>
                    <span className="card__badge">{modelo}</span>
                    <span className="card__badge">{tipo}</span>
                    <span className="card__badge">{area}</span>
                </div>
                <div className="card__actions">
                    <span>{publicada}</span>
                    <Link to={`/vaga/${id}`}>candidatar-se</Link>
                </div>
            </div>
    )
}

export default VagaCard;
