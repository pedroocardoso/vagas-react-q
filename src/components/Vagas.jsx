import { useState } from 'react';
import vagaList from '../data/vagas.js'
import VagaCard from './VagaCard.jsx';

// Configuração dos filtros: cada grupo diz qual CAMPO da vaga ele filtra
// e quais opções aparecem. Os textos das opções precisam ser IGUAIS aos
// valores gravados em vagas.js (ex.: "Meio período", "São Paulo").
const gruposFiltro = [
    { campo: 'tipo', titulo: 'Tipo de vaga', opcoes: ['Efetivo', 'Estágio', 'Meio período'] },
    { campo: 'area', titulo: 'Área', opcoes: ['Engenharia', 'Design', 'Gestão'] },
    { campo: 'localizacao', titulo: 'Localização', opcoes: ['São Paulo', 'Santa Catarina', 'Rio de Janeiro'] },
];

// Estado inicial: nenhum filtro marcado em nenhum grupo
const filtrosVazios = { tipo: [], area: [], localizacao: [] };

function Vagas (){
    const [filtros, setFiltros] = useState(filtrosVazios);

    // Painel de filtros aberto/fechado (só faz diferença no celular)
    const [filtrosAbertos, setFiltrosAbertos] = useState(false);

    // Quantos checkboxes estão marcados no total (somando os 3 grupos)
    const quantidadeAtivos = filtros.tipo.length + filtros.area.length + filtros.localizacao.length;

    // Marca ou desmarca uma opção dentro de um grupo
    function alternarFiltro(campo, opcao) {
        const marcadas = filtros[campo];

        const novasMarcadas = marcadas.includes(opcao)
            ? marcadas.filter(item => item !== opcao)   // já estava marcada → remove
            : [...marcadas, opcao];                     // não estava → adiciona

        setFiltros({ ...filtros, [campo]: novasMarcadas });
    }

    function limparFiltros() {
        setFiltros(filtrosVazios);
    }

    // Uma vaga passa num grupo se:
    //  - nenhuma opção do grupo está marcada (grupo não filtra nada), OU
    //  - o valor da vaga está entre as opções marcadas  → OR dentro do grupo
    function passaNoGrupo(vaga, campo) {
        const marcadas = filtros[campo];
        return marcadas.length === 0 || marcadas.includes(vaga[campo]);
    }

    // A vaga precisa passar em TODOS os grupos → AND entre grupos
    const vagasFiltradas = vagaList.filter(vaga =>
        passaNoGrupo(vaga, 'tipo') &&
        passaNoGrupo(vaga, 'area') &&
        passaNoGrupo(vaga, 'localizacao')
    );

    const total = vagasFiltradas.length;

    return(
        <>
        <main>
            <div className="conteudo__header">
                <h2>Últimas vagas</h2>
                <span>{total} de {vagaList.length} {total === 1 ? 'vaga' : 'vagas'} - atualizado agora</span>
            </div>

            {total === 0 ? (
                <div className="vazio">
                    <p className="vazio__titulo">Nenhuma vaga encontrada</p>
                    <p className="vazio__texto">Tente remover algum filtro para ver mais resultados.</p>
                    <button type="button" className="btn-limpar" onClick={limparFiltros}>
                        Limpar filtros
                    </button>
                </div>
            ) : (
                vagasFiltradas.map((vaga) => (
                    <VagaCard
                        id={vaga.id}
                        key={vaga.id}
                        empresa={vaga.empresa}
                        cargo={vaga.cargo}
                        salario={vaga.salario}
                        modelo={vaga.modelo}
                        publicada={vaga.publicada}
                        tipo={vaga.tipo}
                        area={vaga.area}
                        localizacao={vaga.localizacao}
                    />
                ))
            )}
        </main>

        <aside>
            <div className="conteudo__header filtros__topo">
                <h3>
                    Filtros
                    {quantidadeAtivos > 0 && (
                        <span className="filtros__contador">{quantidadeAtivos}</span>
                    )}
                </h3>

                <div className="filtros__acoes">
                    <button type="button" className="btn-limpar" onClick={limparFiltros}>
                        Limpar
                    </button>

                    {/* Só aparece no celular (o CSS esconde no computador) */}
                    <button
                        type="button"
                        className="btn-filtros"
                        aria-expanded={filtrosAbertos}
                        onClick={() => setFiltrosAbertos(!filtrosAbertos)}
                    >
                        {filtrosAbertos ? 'Ocultar' : 'Mostrar'}
                        <i className={filtrosAbertos ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-down'}></i>
                    </button>
                </div>
            </div>

            <div className={filtrosAbertos ? 'filtros__grupos filtros__grupos--aberto' : 'filtros__grupos'}>
            {gruposFiltro.map((grupo) => (
                <div className="conteudo__filter" key={grupo.campo}>
                    <p>{grupo.titulo}</p>

                    {grupo.opcoes.map((opcao) => (
                        <label key={opcao}>
                            <input
                                className='filtro'
                                type="checkbox"
                                checked={filtros[grupo.campo].includes(opcao)}
                                onChange={() => alternarFiltro(grupo.campo, opcao)}
                            /> {opcao}
                        </label>
                    ))}
                </div>
            ))}
            </div>
        </aside>
      </>
    )
}

export default Vagas;