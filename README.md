# OpenBoard

Grupo: Pedro Cardoso

## Melhorias de design
- **Tela de login moderna:** imagem de fundo em tela cheia, cartão translúcido centralizado com animação de entrada, ícones dentro dos campos (Font Awesome) e destaque verde ao focar um campo.
- **Identidade visual da Home:** paleta verde definida em variáveis CSS (`:root`), fonte Inter, header fixo e translúcido, botões com efeito de elevação e seções do Hero com fundos alternados.
- **Cards de vaga:** ícone com a inicial da empresa, informações em "pílulas" (salário, modelo, tipo e área), localização junto ao nome da empresa e efeito de hover.
- **Depoimentos em grade** responsiva, com aspas decorativas.
- **Página de detalhes institucional:** breadcrumb (Vagas / área / cargo), cabeçalho com ícone da empresa, seções "Sobre a empresa", "Jornada de trabalho" e "Benefícios", e um resumo lateral que acompanha a rolagem.
- **Tela "Vaga não encontrada"** estilizada, com botão para voltar às vagas.
- **Página de publicar vaga** no mesmo padrão visual: campos em duas colunas, destaque em vermelho nos campos em branco e avisos de erro e sucesso.
- **Layout responsivo:** em telas pequenas os cards, os detalhes e o formulário passam para uma coluna, e os filtros ficam no topo da lista.

## Melhorias de funcionalidade
- **Visualizar próxima vaga:** link na página de detalhes que leva para a vaga com o próximo id. Na última vaga, o link é substituído pelo texto "Esta é a última vaga".
- **Candidatura por vaga:** depois de clicar em "Candidatar-se", o botão muda para "Candidatura enviada" e não pode ser clicado de novo. A confirmação vale só para a vaga atual: ao ir para a próxima, o botão volta ao normal.
- **Detalhes completos das vagas:** cada vaga tem o campo `detalhes`, com apresentação da empresa, carga horária, dias trabalhados e lista de benefícios.
- **Rolagem para o topo:** ao trocar de página, a tela sempre começa no topo (componente `ScrollToTop`).
- **Filtros no celular:** painel recolhível com botão "Mostrar/Ocultar", contador de filtros ativos e opções em formato de "chips".
- **Botão "Limpar filtros" no aviso de "Nenhuma vaga encontrada"**, para sair do resultado vazio com um clique.
- **Contador no singular e no plural:** "1 vaga" / "15 vagas".
- **Formulário de publicar vaga mais seguro:** modelo, tipo, área e localização são escolhidos em listas (`<select>`) com os mesmos valores dos filtros; campos preenchidos só com espaços contam como vazios; o erro some assim que o campo é corrigido; o formulário é limpo após publicar.
- **15 vagas cadastradas**, com 5 vagas para cada opção de filtro.

## Como rodar
Requer **Node.js 20.19 ou superior** (o Vite 8 não funciona no Node 18).

```bash
npm install
npm run dev
```
