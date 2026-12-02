# Checklist — Trabalho Final (N3) OpenBoard

> Entrega: link do GitHub no AVA até **03/12/2026 às 18h50**
> Marque com `[x]` o que for concluído.

---

## Itens avaliados

### 1. Página Detalhes da vaga (0,5 + 1,0)
- [x] Rota `/vaga/:id` carrega os dados dinamicamente pelo `id`
- [x] Mostra "Vaga com ID … não encontrada" quando o id não existe
- [x] Tem Header e Footer
- [x] Layout bonito e organizado com o visual do OpenBoard
- [x] Botão **Candidatar-se** que mostra mensagem de confirmação

### 2. Filtros (1,0 + 1,5)
- [x] Adicionar campos `tipo` e `localizacao` nas vagas
- [x] Adicionar mais vagas, com tipos, áreas e localizações diferentes (15 vagas, 5 por opção de filtro)
- [x] Checkboxes ligados a estado (`useState`)
- [x] OR dentro do mesmo grupo (Estágio + Efetivo → mostra os dois)
- [x] AND entre grupos (Estágio + Engenharia → só as que têm os dois)
- [x] Contador "X vagas" acompanha o filtro
- [x] Empty state: "Nenhuma vaga encontrada" (demonstrar com Estágio + Gestão)
- [x] "Limpar" desmarca tudo e mostra todas as vagas
- [x] Filtros no celular: painel no topo, recolhível (Mostrar/Ocultar), contador de filtros ativos e opções em "chips"

### 3. Publicar vaga (1,0 + 1,5)
- [x] Criar a página e a rota de publicar vaga (`/publicar-vaga`)
- [x] Botões "Publicar Vaga" (Header e Hero) levam para a página
- [x] Formulário com todos os campos da vaga, exceto `id` e `publicada`
- [x] Ao salvar, valida os campos → mensagem de erro se algum estiver em branco
- [x] Com tudo preenchido → chama a função `salvar()` vazia e mostra mensagem de sucesso

### 4. Ícone da vaga (0,1 + 0,4)
- [x] Ícone = primeira letra da empresa, calculada a partir do dado (`empresa.charAt(0)`)

### 5. VagaCard por props (0,1 + 0,4)
- [x] Recebe `id`, `cargo`, `salario`, `modelo` e `publicada` por props
- [x] Remover o `"Vercel"` fixo e usar a prop `empresa`
- [x] Passar `area` (e os campos novos `tipo` e `localizacao`) de `Vagas.jsx` para o card

### 6. Melhorias de design e funcionalidade (0,1 + 0,9)
- [x] Layout da tela de login (fundo em tela cheia, cartão translúcido, ícones nos campos, título "OpenBoard")
- [x] Home redesenhada (paleta verde, variáveis CSS, cards com hover, depoimentos em grid, fonte Inter)
- [x] Detalhes da vaga: link "Visualizar próxima vaga" ao lado do título (na última vaga vira o texto "Esta é a última vaga")
- [x] Detalhes da vaga: breadcrumb, seções (empresa, jornada, benefícios), resumo lateral e tela de "não encontrada" estilizada
- [x] Outras: candidatura por vaga, ScrollToTop, filtros no celular, contador singular/plural, formulário de publicar com selects e destaque por campo
- [x] Cada melhoria descrita no README.md

### 7. Alterações durante a apresentação (0,5 + 1,0)
- [ ] Entender cada parte do código para conseguir alterar ao vivo

---

## Penalidades (regras obrigatórias)
- [x] Abre com `npm install` e `npm run dev` (−10)
- [x] Usa o pacote `react-router` para as rotas (−2)
- [x] Páginas em `pages/` e componentes em `components/` (−2)
- [x] Cada seção da Home é um componente em `components/` (−1)
- [x] O modelo da vaga tem todos os campos do exemplo (−2)
- [x] Vagas com `.map()` e `key={item.id}` → ids únicos de 1 a 15 (−2,5)
- [x] Depoimentos com `.map()` e `key={item.id}` → dados em `src/data/depoimentos.js` (−2,5)
- [x] README.md no modelo pedido (−0,5): conferir os nomes do grupo
- [x] Commits no meu usuário (−1,5)
- [ ] Commits de cada colega do grupo, se houver (−1,5 por pessoa)

---

## Bugs
- [ ] Botão "Assinar" da newsletter quebra a página (`setError` e `setSucess` não existem em `News.jsx`)

---

## Entrega
- [x] Repositório no GitHub (`main`)
- [ ] Commit e push de tudo o que está pendente
- [ ] Postar o link do GitHub e os nomes do grupo no AVA até 03/12 às 18h50
- [ ] Deixar o repositório público no dia da apresentação
- [ ] Após a apresentação: postar o ZIP no AVA, **sem** `node_modules`

---

## README.md (modelo exigido)
```md
# OpenBoard

Grupo: [Nome 1] e [Nome 2] e [Nome 3]

## Melhorias de design
- [descreva cada melhoria]

## Melhorias de funcionalidade
- [descreva cada melhoria]

[Qualquer outra informação que você queira colocar no arquivo]
```
