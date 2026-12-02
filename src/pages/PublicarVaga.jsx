import { useState } from "react";
import { Link } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/publicarVaga.css";

// Campos principais da vaga (todos os do modelo, exceto id e publicada).
// Quem tem "opcoes" vira <select>; os outros viram <input>.
const camposVaga = [
    { nome: "empresa", rotulo: "Empresa", placeholder: "Ex.: Tech Solutions" },
    { nome: "cargo", rotulo: "Cargo", placeholder: "Ex.: Desenvolvedor Front-end" },
    { nome: "salario", rotulo: "Salário", placeholder: "Ex.: R$3.500,00" },
    { nome: "modelo", rotulo: "Modelo de contratação", opcoes: ["CLT", "PJ", "CLT/PJ", "Estágio"] },
    { nome: "tipo", rotulo: "Tipo de vaga", opcoes: ["Efetivo", "Estágio", "Meio período"] },
    { nome: "area", rotulo: "Área", opcoes: ["Engenharia", "Design", "Gestão"] },
    { nome: "localizacao", rotulo: "Localização", opcoes: ["São Paulo", "Santa Catarina", "Rio de Janeiro"] },
];

// Campos do objeto "detalhes" (os que aparecem na página da vaga)
const camposDetalhes = [
    { nome: "apresentacao", rotulo: "Sobre a empresa", placeholder: "Apresente a empresa em poucas linhas", textarea: true },
    { nome: "cargaHoraria", rotulo: "Carga horária", placeholder: "Ex.: 40 horas semanais" },
    { nome: "diasTrabalhados", rotulo: "Dias trabalhados", placeholder: "Ex.: Segunda a sexta-feira, das 9h às 18h" },
    { nome: "beneficios", rotulo: "Benefícios", placeholder: "Vale-refeição\nPlano de saúde\nGympass", textarea: true, dica: "Escreva um benefício por linha." },
];

const todosOsCampos = [...camposVaga, ...camposDetalhes];

// Estado inicial: todos os campos em branco
const formularioVazio = {
    empresa: "",
    cargo: "",
    salario: "",
    modelo: "",
    tipo: "",
    area: "",
    localizacao: "",
    apresentacao: "",
    cargaHoraria: "",
    diasTrabalhados: "",
    beneficios: "",
};

// Pedido do enunciado: função vazia, só é chamada quando tudo está válido
function salvar() {}

function PublicarVaga() {
    const [formulario, setFormulario] = useState(formularioVazio);
    const [erros, setErros] = useState([]);          // nomes dos campos em branco
    const [sucesso, setSucesso] = useState(false);

    // Um único handler para TODOS os campos: o "name" do input diz qual chave atualizar
    function alterarCampo(evento) {
        const { name, value } = evento.target;

        setFormulario({ ...formulario, [name]: value });
        setErros(erros.filter(campo => campo !== name));   // some o erro do campo que foi corrigido
        setSucesso(false);
    }

    function enviar(evento) {
        evento.preventDefault();   // impede o navegador de recarregar a página

        // .trim() tira os espaços: "   " também conta como em branco
        const camposEmBranco = todosOsCampos
            .filter(campo => formulario[campo.nome].trim() === "")
            .map(campo => campo.nome);

        if (camposEmBranco.length > 0) {
            setErros(camposEmBranco);
            setSucesso(false);
            return;
        }

        salvar();
        setSucesso(true);
        setErros([]);
        setFormulario(formularioVazio);
    }

    function renderizarCampo(campo) {
        const temErro = erros.includes(campo.nome);
        const id = `campo-${campo.nome}`;

        let controle;
        if (campo.opcoes) {
            controle = (
                <select id={id} name={campo.nome} value={formulario[campo.nome]} onChange={alterarCampo}>
                    <option value="">Selecione...</option>
                    {campo.opcoes.map(opcao => (
                        <option key={opcao} value={opcao}>{opcao}</option>
                    ))}
                </select>
            );
        } else if (campo.textarea) {
            controle = (
                <textarea id={id} name={campo.nome} rows="5" placeholder={campo.placeholder} value={formulario[campo.nome]} onChange={alterarCampo} />
            );
        } else {
            controle = (
                <input id={id} type="text" name={campo.nome} placeholder={campo.placeholder} value={formulario[campo.nome]} onChange={alterarCampo} />
            );
        }

        let classes = "publicar__campo";
        if (campo.textarea) classes += " publicar__campo--inteiro";
        if (temErro) classes += " publicar__campo--erro";

        return (
            <div key={campo.nome} className={classes}>
                <label htmlFor={id}>{campo.rotulo}</label>
                {controle}
                {campo.dica && <span className="publicar__dica">{campo.dica}</span>}
                {temErro && <span className="publicar__erro">Este campo é obrigatório.</span>}
            </div>
        );
    }

    return (
        <>
            <Header />
            <main className="publicar">
                <nav className="publicar__breadcrumb">
                    <Link to="/home">Vagas</Link>
                    <span>/</span>
                    <span className="publicar__breadcrumb-atual">Publicar vaga</span>
                </nav>

                <div className="publicar__topo">
                    <h1>Publicar vaga</h1>
                    <p>Preencha as informações abaixo. Todos os campos são obrigatórios.</p>
                </div>

                {/* noValidate: desliga a validação do navegador para usarmos a nossa */}
                <form className="publicar__form" onSubmit={enviar} noValidate>
                    <section className="publicar__secao">
                        <h2>Informações da vaga</h2>
                        <div className="publicar__grade">
                            {camposVaga.map(renderizarCampo)}
                        </div>
                    </section>

                    <section className="publicar__secao">
                        <h2>Detalhes da vaga</h2>
                        <div className="publicar__grade">
                            {camposDetalhes.map(renderizarCampo)}
                        </div>
                    </section>

                    {erros.length > 0 && (
                        <div className="publicar__alerta publicar__alerta--erro" role="alert">
                            <i className="fa-solid fa-circle-exclamation"></i>
                            <div>
                                <strong>Não foi possível publicar a vaga.</strong>
                                <p>
                                    {erros.length === 1
                                        ? "1 campo está em branco."
                                        : `${erros.length} campos estão em branco.`} Preencha os campos destacados.
                                </p>
                            </div>
                        </div>
                    )}

                    {sucesso && (
                        <div className="publicar__alerta publicar__alerta--sucesso" role="status">
                            <i className="fa-solid fa-circle-check"></i>
                            <div>
                                <strong>Vaga publicada com sucesso!</strong>
                                <p>
                                    Ela já pode ser encontrada pelos candidatos. <Link to="/home">Ver vagas</Link>
                                </p>
                            </div>
                        </div>
                    )}

                    <div className="publicar__acoes">
                        <Link to="/home" className="publicar__cancelar">Cancelar</Link>
                        <button type="submit" className="publicar__botao">
                            Publicar vaga <i className="fa-solid fa-paper-plane"></i>
                        </button>
                    </div>
                </form>
            </main>
            <Footer />
        </>
    );
}

export default PublicarVaga;
