import { useState } from "react";
import { Link, useParams } from "react-router";
import vagaList from "../data/vagas";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/vagaDetalhe.css";


function VagaDetalhe() {
    const { id } = useParams();

    // Guarda o ID da vaga em que o usuário se candidatou (null = nenhuma).
    // Hooks precisam ficar ANTES de qualquer "return" condicional.
    const [candidaturaId, setCandidaturaId] = useState(null);

    const vagasLoop = vagaList.filter(item => {
        return item.id === Number(id);
    });

    if (vagasLoop.length === 0) {
        return (
            <>
                <Header />
                <main className="detalhe">
                    <section className="detalhe__vazio">
                        <h1>Vaga com ID {id} não encontrada</h1>
                        <p>A vaga pode ter sido encerrada ou o endereço está incorreto.</p>
                        <Link to="/home" className="detalhe__botao">Ver todas as vagas</Link>
                    </section>
                </main>
                <Footer />
            </>
        );
    }

    const vagaSelecionada = vagasLoop[0];
    const detalhes = vagaSelecionada.detalhes;

    // Próxima vaga = a de menor id entre as que têm id MAIOR que o atual.
    // Se não houver nenhuma, proximaVaga fica undefined.
    const proximaVaga = vagaList
        .filter(item => item.id > vagaSelecionada.id)
        .sort((a, b) => a.id - b.id)[0];

    // Só está "candidatado" se o ID guardado for o desta vaga.
    // Assim, ao ir para a próxima vaga, o botão volta ao normal sozinho.
    const candidatado = candidaturaId === vagaSelecionada.id;

    function candidatar() {
        setCandidaturaId(vagaSelecionada.id);
    }

    return (
        <>
            <Header />
            <main className="detalhe">
                <nav className="detalhe__breadcrumb">
                    <Link to="/home">Vagas</Link>
                    <span>/</span>
                    <span>{vagaSelecionada.area}</span>
                    <span>/</span>
                    <span className="detalhe__breadcrumb-atual">{vagaSelecionada.cargo}</span>
                </nav>

                <div className="detalhe__cabecalho">
                    <div className="detalhe__identificacao">
                        <div className="detalhe__avatar">
                            {vagaSelecionada.empresa.charAt(0)}
                        </div>
                        <div>
                            <h1 className="detalhe__cargo">{vagaSelecionada.cargo}</h1>
                            <ul className="detalhe__meta">
                                <li><i className="fa-regular fa-building"></i>{vagaSelecionada.empresa}</li>
                                <li><i className="fa-solid fa-layer-group"></i>{vagaSelecionada.area}</li>
                                <li><i className="fa-regular fa-clock"></i>Publicada há {vagaSelecionada.publicada}</li>
                            </ul>
                        </div>
                    </div>

                    {/* Link não tem "disabled": se não houver próxima vaga,
                        mostramos um texto apagado no lugar do link. */}
                    {proximaVaga ? (
                        <Link to={`/vaga/${proximaVaga.id}`} className="detalhe__proxima">
                            Visualizar próxima vaga <i className="fa-solid fa-arrow-right"></i>
                        </Link>
                    ) : (
                        <span className="detalhe__proxima detalhe__proxima--desativada">
                            Esta é a última vaga
                        </span>
                    )}
                </div>

                <div className="detalhe__grid">
                    <article>
                        {detalhes ? (
                            <>
                                <section className="detalhe__secao">
                                    <h2>Sobre a empresa</h2>
                                    <p>{detalhes.apresentacao}</p>
                                </section>

                                <section className="detalhe__secao">
                                    <h2>Jornada de trabalho</h2>
                                    <dl className="detalhe__jornada">
                                        <div>
                                            <dt>Carga horária</dt>
                                            <dd>{detalhes.cargaHoraria}</dd>
                                        </div>
                                        <div>
                                            <dt>Dias trabalhados</dt>
                                            <dd>{detalhes.diasTrabalhados}</dd>
                                        </div>
                                    </dl>
                                </section>

                                <section className="detalhe__secao">
                                    <h2>Benefícios</h2>
                                    <ul className="detalhe__lista">
                                        {detalhes.beneficios.map(beneficio => (
                                            <li key={beneficio}>{beneficio}</li>
                                        ))}
                                    </ul>
                                </section>
                            </>
                        ) : (
                            <section className="detalhe__secao">
                                <p>Esta vaga ainda não possui detalhes cadastrados.</p>
                            </section>
                        )}
                    </article>

                    <aside className="detalhe__resumo">
                        <h2>Resumo da vaga</h2>
                        <dl>
                            <div className="detalhe__dado">
                                <dt>Salário</dt>
                                <dd>{vagaSelecionada.salario}</dd>
                            </div>
                            <div className="detalhe__dado">
                                <dt>Modelo</dt>
                                <dd>{vagaSelecionada.modelo}</dd>
                            </div>
                            <div className="detalhe__dado">
                                <dt>Tipo</dt>
                                <dd>{vagaSelecionada.tipo}</dd>
                            </div>
                            <div className="detalhe__dado">
                                <dt>Área</dt>
                                <dd>{vagaSelecionada.area}</dd>
                            </div>
                            <div className="detalhe__dado">
                                <dt>Localização</dt>
                                <dd>{vagaSelecionada.localizacao}</dd>
                            </div>
                            <div className="detalhe__dado">
                                <dt>Publicada</dt>
                                <dd>há {vagaSelecionada.publicada}</dd>
                            </div>
                            <div className="detalhe__dado">
                                <dt>Código</dt>
                                <dd>#{vagaSelecionada.id}</dd>
                            </div>
                        </dl>

                        <button
                            type="button"
                            className="detalhe__botao"
                            disabled={candidatado}
                            onClick={candidatar}
                        >
                            {candidatado ? (
                                <>Candidatura enviada <i className="fa-solid fa-check"></i></>
                            ) : (
                                <>Candidatar-se <i className="fa-regular fa-paper-plane"></i></>
                            )}
                        </button>

                        {candidatado && (
                            <div className="detalhe__confirmacao" role="status">
                                <i className="fa-solid fa-circle-check"></i>
                                <div>
                                    <strong>Candidatura enviada com sucesso!</strong>
                                    <p>
                                        A {vagaSelecionada.empresa} recebeu seu interesse na vaga
                                        de {vagaSelecionada.cargo}. Acompanhe seu e-mail para os próximos passos.
                                    </p>
                                </div>
                            </div>
                        )}
                    </aside>
                </div>
            </main>
            <Footer />
        </>
    )
}

export default VagaDetalhe;
