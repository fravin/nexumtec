# Etapa 03 — Simplificar o menu principal

## Objetivo

Organizar a navegação principal em sete itens, reunindo soluções e segmentos em submenus, sem criar páginas nem alterar o restante da aplicação.

## Alteração pontual

Alterar somente `src/components/Header.tsx` no código do site.

1. Organizar o menu principal nesta ordem:
   - **Início:** rota `/`.
   - **Soluções:** submenu com Presença Digital, Atendimento Digital, Desenvolvimento de Soluções Digitais e Inteligência Artificial e Automação. Como os quatro pilares estão reunidos na seção de serviços e não possuem páginas próprias, todos direcionarão à âncora existente `#servicos` da homepage.
   - **Segmentos:** submenu com **Saúde** (`/saude`) e **Negócios** (`/negocios`).
   - **Projetos:** âncora existente `#projetos` da homepage.
   - **Sobre:** rota `/sobre`.
   - **Blog:** rota `/blog`.
   - **Fale conosco:** rota `/contato`.
2. No desktop, apresentar Soluções e Segmentos como menus suspensos acionáveis por clique e teclado, mantendo a tipografia, as cores e o estilo visual atuais.
3. No mobile, apresentar esses mesmos grupos de forma expansível dentro do menu existente, sem retirar nenhuma opção e sem gerar rolagem horizontal.
4. Fechar o menu mobile após uma navegação e permitir fechamento pela tecla Esc, devolvendo o foco ao botão de abertura. Manter estados e rótulos acessíveis para abrir, fechar e expandir os grupos.
5. Manter logotipo, CV e links sociais existentes. Fale conosco passará a integrar a lista principal, sem duplicar o botão de contato no cabeçalho.

## Preservação

Não alterar seções da homepage, outras páginas, rodapé, rotas, metadados, integrações, dados, estilos globais ou dependências. Não criar páginas, excluir rotas ou renomear destinos existentes.

## Detalhes técnicos

O cabeçalho atual possui oito links lineares, navegação por rotas/âncoras e um menu mobile condicional. A alteração reutilizará essa lógica e os componentes já disponíveis de menu suspenso e expansão, que oferecem comportamento de teclado, sem adicionar bibliotecas.

As rotas `/saude`, `/negocios`, `/sobre`, `/blog` e `/contato` já existem, assim como as seções `#servicos` e `#projetos` na homepage.

## Validação após implementação

- Conferir desktop e mobile, incluindo 1280 × 1800 e 375 × 812.
- Confirmar a ordem dos sete itens e o conteúdo dos dois submenus.
- Testar mouse e teclado: abrir, percorrer, selecionar e fechar com Esc, verificando o foco.
- Testar Início, os quatro pilares, Saúde, Negócios, Projetos, Sobre, Blog e Fale conosco.
- Testar as âncoras tanto na homepage quanto a partir de outra rota.
- Confirmar que o menu mobile fecha após a navegação e que não há cortes ou rolagem horizontal.
- Conferir a compilação e revisar o diff para garantir o escopo exclusivo do cabeçalho.

## Entrega

Resumir a alteração, informar `src/components/Header.tsx` como arquivo de código alterado e relatar os testes realizados ou qualquer limitação encontrada.
