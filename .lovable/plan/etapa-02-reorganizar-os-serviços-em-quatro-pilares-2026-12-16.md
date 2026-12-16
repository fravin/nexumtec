# Etapa 02 — Reorganizar os serviços em quatro pilares

## Objetivo

Apresentar os quatro pilares comerciais da Nexum na seção de serviços da página inicial, com textos claros e leitura equilibrada, sem alterar a identidade visual ou outras partes do site.

## Alteração pontual

Alterar somente `src/components/Services.tsx` no código do site.

1. Substituir o título por **“Soluções digitais para cada etapa do seu negócio.”** e o subtítulo por **“Da presença online à automação de processos, conectamos estratégia, desenvolvimento e tecnologia.”**
2. Reorganizar os seis cards atuais em quatro, mantendo numeração, animações, ícones, cores, bordas e estilos existentes:
   - **Presença Digital:** fortalecimento da marca, visibilidade e oportunidades; criação de sites e landing pages, gestão de Instagram e redes sociais, planejamento e produção de conteúdo, SEO e posicionamento digital.
   - **Atendimento Digital:** organização dos canais e experiência eficiente e humanizada; WhatsApp Business, CRM e gestão de contatos, padronização do atendimento e integração de canais digitais.
   - **Desenvolvimento de Soluções Digitais:** sistemas e aplicações para necessidades reais; sistemas personalizados, aplicações web, plataformas de gestão e integrações de sistemas e APIs.
   - **Inteligência Artificial e Automação:** redução de tarefas repetitivas, informações conectadas e melhores decisões; agentes de inteligência artificial, automação de processos, Business Intelligence, dashboards e análise de dados.
3. Usar os textos do anexo integralmente, com uma lista semanticamente correta e legível dos serviços em cada card. Escolher os ícones na biblioteca Lucide já utilizada, sem adicionar dependências.
4. Ajustar apenas o grid da seção para uma coluna no celular e duas colunas em telas maiores, formando um conjunto equilibrado de quatro cards.
5. Preservar o selo “O que fazemos” e a chamada final de criação de sites, incluindo seu link existente para `/criacao-de-sites`, cuja rota já existe.

## Preservação

Não alterar outras seções da página inicial, menu, rodapé, rotas, metadados, integrações, dados, estilos globais ou dependências. Não criar páginas nem links novos.

## Detalhes técnicos

O componente atual contém seis cards em um array, usa `AnimatedSection`, ícones Lucide e um grid com bordas finas. A alteração reutilizará essa estrutura, substituindo o conteúdo e adaptando somente a apresentação da lista e o número de colunas necessário aos quatro pilares.

## Validação após implementação

- Conferir desktop e celular, incluindo 1280 × 1800 e 375 × 812.
- Confirmar os textos exatos, quatro cards, ausência de cortes e de rolagem horizontal.
- Confirmar que cada card apresenta seus quatro serviços e que os títulos mantêm a hierarquia semântica.
- Acionar “Criação de sites” e confirmar a abertura da página existente.
- Conferir a compilação e revisar o diff para garantir que apenas a seção solicitada mudou.

## Entrega

Resumir a alteração, informar `src/components/Services.tsx` como arquivo de código alterado e relatar os testes realizados ou qualquer limitação encontrada.
