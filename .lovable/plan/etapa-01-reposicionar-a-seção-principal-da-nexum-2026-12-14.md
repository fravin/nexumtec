# Etapa 01 — Reposicionar a seção principal da Nexum

## Objetivo

Deixar claro, logo na abertura, que a Nexum trabalha tanto com presença digital quanto com desenvolvimento tecnológico, sem mudar a identidade visual do site.

## Alteração pontual

Alterar somente `src/components/Hero.tsx` no código do site.

1. Substituir o H1 por:

   **Fortaleça sua presença digital.**
   **Transforme seu negócio com tecnologia.**

   Manter um único H1, com as duas frases no mesmo título. Usar o destaque azul e itálico existente em “presença digital” e “tecnologia”, preservando a fonte e seus tamanhos atuais. Permitir que o texto se ajuste naturalmente à largura da tela, sem impor duas linhas no celular.

2. Substituir o subtítulo pelo texto exato:

   “Criamos sites, gerenciamos redes sociais, estruturamos o atendimento digital e desenvolvemos sistemas, automações e soluções de inteligência artificial para clínicas e empresas.”

3. Incluir abaixo do subtítulo, de forma discreta e dentro do mesmo bloco animado, a assinatura:

   “Tecnologia que aproxima pessoas, simplifica processos e gera oportunidades.”

   Usar a tipografia de texto e as cores existentes. Se a validação mostrar que a assinatura compromete a apresentação, omiti-la conforme a condição prevista no anexo, sem redesenhar a seção.

4. Atualizar somente os rótulos dos botões:
   - Principal: **Solicitar diagnóstico digital** — manter o destino atual `/briefing`.
   - Secundário: **Conhecer nossas soluções** — manter a rolagem atual para `#verticais`.

## Preservação

Manter o selo “Nexum Tecnologia · Rio de Janeiro”, o vídeo e suas versões por orientação, as imagens de cobertura, os elementos gráficos, as animações e os quatro cartões existentes. Não reposicionar nem reescrever os cartões nesta etapa.

Não alterar outras seções, páginas, rotas, metadados, integrações, dados ou dependências. O SEO semântico desta etapa se limita à hierarquia correta de títulos.

## Detalhes técnicos

O componente atual já usa um H1, destaque azul por `.serif-display em`, animações compartilhadas e botões com destinos funcionais. Reutilizar esses recursos sem modificar os estilos globais ou a lógica de escolha do vídeo.

Adicionar a assinatura no bloco do subtítulo, preservando o espaçamento externo do conjunto; limitar qualquer ajuste de espaçamento ao necessário para acomodar os novos textos dentro do Hero.

## Validação após implementação

- Conferir a apresentação no navegador em desktop (1280 × 1800) e celular (375 × 812 e 495 × 1814).
- Confirmar os textos exatos, a legibilidade, a ausência de cortes e de rolagem horizontal.
- Confirmar que a página inicial renderiza exatamente um H1.
- Acionar o botão principal e confirmar a abertura do briefing.
- Acionar o botão secundário e confirmar a rolagem para a seção de verticais.
- Verificar que o fundo e as animações não foram alterados.
- Conferir a checagem de compilação posterior à alteração e revisar o diff para garantir o escopo exclusivo.

## Entrega

Resumir a alteração, informar `src/components/Hero.tsx` como arquivo de código alterado e relatar os testes realizados ou qualquer limitação encontrada.
