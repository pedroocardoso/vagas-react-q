import { useParams } from "react-router";
import vagaList from "../data/vagas";


function VagaDetalhe() {
    const { id } = useParams();
    const vagasLoop = vagaList.filter(item => {
        return item.id === Number(id);
    });

    if (vagasLoop.length === 0) {
        return (
            <div>
                <h1>Vaga com ID {id} não encontrada</h1>
            </div>
        );
    }

    const vagaSelecionada = vagasLoop[0];

    return (

        <div>
            <h1>Detalhes da Vaga {id}</h1>
            <h3>{vagaSelecionada.cargo}</h3>
            <p>Empresa: {vagaSelecionada.empresa}</p>
            <p>Salário: {vagaSelecionada.salario}</p>
            <p>Modelo: {vagaSelecionada.modelo}</p>
            <p>Área: {vagaSelecionada.area}</p>
        </div>
    )
}

export default VagaDetalhe;