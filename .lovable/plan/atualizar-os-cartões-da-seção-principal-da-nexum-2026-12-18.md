# Atualizar os cartões da seção principal da Nexum

## Objetivo
Alinhar os quatro cartões mostrados na imagem aos pilares comerciais atuais, preservando a identidade visual e o restante da página.

## Estado confirmado
A imagem mostra os cartões definidos em `src/components/Hero.tsx`, não os cartões da seção Serviços. Eles ainda apresentam Automação Inteligente, Experiência do Paciente, Gestão Simples e Treinamento de Equipes.

As seis prioridades solicitadas já estão aplicadas no código atual:
1. Título e descrição da homepage atualizados em `Index.tsx`, com textos correspondentes em `index.html` e `scripts/prerender-seo.mjs`.
2. Texto de Saúde em `Verticals.tsx` com “15 anos na área da Saúde e tecnologia aplicada”.
3. Faixa de termos com Presença Digital e Atendimento Digital.
4. Chamada final abrangendo presença e processos do negócio.
5. Atalho “Ver modelos de sites” em Projetos, direcionado para `/criacao-de-sites`.
6. Botão “Conhecer nossas soluções” direcionado para `#servicos`.

Essas constatações são do código atual; não confirmam qual versão está publicada no domínio público.

## Alteração proposta
Substituir somente os títulos, descrições e ícones dos quatro cartões da seção principal, nesta ordem:

| Cartão | Descrição proposta | Ícone |
| --- | --- | --- |
| Presença Digital | Sites e redes sociais para fortalecer sua marca e conectar seu negócio a novos clientes. | Globo |
| Atendimento Digital | Canais e fluxos organizados para aproximar pessoas e melhorar o atendimento de clientes e pacientes. | Conversas |
| Desenvolvimento de Soluções Digitais | Sistemas sob medida para simplificar a operação e apoiar o crescimento de clínicas e empresas. | Sistema ou código |
| Inteligência Artificial e Automação | IA e automações para reduzir tarefas repetitivas e dar mais tempo à equipe para o que importa. | Robô |

Manter os cartões como resumos curtos, sem duplicar as listas detalhadas da seção Serviços e sem adicionar métricas ou resultados fictícios.

## Preservação
- Manter a grade existente: um cartão por linha no celular, dois em telas intermediárias e quatro em telas grandes.
- Preservar cores, tipografia, bordas, espaçamentos, animações e fundo em vídeo.
- Não alterar o título principal, subtítulo, botões, menu, rotas, integrações ou outras seções.
- Não adicionar dependências nem modificar dados ou serviços internos.

## Validação, na ordem solicitada
1. Conferir título e descrição da homepage e sua consistência com os metadados estáticos.
2. Conferir o texto de 15 anos em Saúde.
3. Conferir Presença Digital e Atendimento Digital na faixa de termos.
4. Conferir a chamada final e o destino do diagnóstico para `/briefing`.
5. Exercitar o atalho para modelos de sites.
6. Exercitar o botão de soluções e sua rolagem para a seção Serviços.
7. Validar os quatro cartões em computador e celular: textos completos, ordem, legibilidade, ausência de cortes e de rolagem horizontal.
8. Conferir os erros de compilação após a alteração.

Não refazer os seis ajustes já presentes; corrigir apenas eventual falha encontrada nas verificações relacionadas a esta solicitação.

## Arquivos previstos
- `src/components/Hero.tsx`: atualização dos quatro cartões e seus ícones.
- `roadmap.md`: registro da atualização e das verificações.

Ao concluir, informar resumidamente os arquivos alterados. Caso haja mudança adicional nos metadados, avisar que ela chega ao site público na próxima publicação.
