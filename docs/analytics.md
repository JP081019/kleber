# Google Analytics 4 — publicação e privacidade

ID: `G-M3KQV63TWH`. Integração oficial: `@next/third-parties/google` 16.4.4, alinhada ao Next.js 16.4.4 após atualização de segurança. O Vercel Web Analytics permanece independente e preservado, com `beforeSend` que remove parâmetros/fragmentos e bloqueia caminhos não aprovados.

## Antes de habilitar a coleta

O componente oficial executa a configuração do fluxo remoto do Google, incluindo sua medição automática. O responsável confirmou nesta implementação que a **Medição otimizada está desativada** no fluxo `G-M3KQV63TWH`. O projeto não tem acesso administrativo à propriedade para auditar essa configuração. A coleta pelo código exige aceitação explícita no banner; não é necessário configurar variável de ambiente.

1. Manter a **Medição otimizada inteira desativada**, incluindo cliques de saída, pesquisa interna, formulários, downloads, vídeos, rolagem e eventos do histórico. Cliques externos podem incluir o telefone e a mensagem da URL do WhatsApp. Manter somente o pageview básico do comando de configuração. O site atual tem uma única página; suas âncoras não são novas páginas.
2. Manter **Google Signals**, coleta de dados fornecidos pelo usuário, recursos de publicidade, personalização de anúncios e destinos adicionais/vínculos publicitários desativados. Verificar também eventos criados no painel que copiem dados de contato.
3. Revisar com o profissional os textos criados em `/politica-de-privacidade` e `/termos-de-uso`, já vinculados no rodapé e no aviso. Confirmar identificação do controlador, atendimento de direitos pelo canal existente, bases legais, retenção real e condições de transferências internacionais. Os textos não representam certificação jurídica; as pendências estão em `docs/auditoria-site.md`.
4. Publicar as alterações em um novo deploy. Não foram realizados commit, push ou deploy por esta implementação.

## Comportamento implementado

- Sem escolha ou com rejeição: nenhum Google tag é carregado e nenhum ping de consentimento é enviado ao Google.
- Aceitação explícita: carrega uma única instância de `GoogleAnalytics`, depois de preparar as configurações de privacidade e negar consentimento publicitário. Não há Google Tag Manager nem implementação paralela de `gtag.js`.
- “Preferências de cookies” permite rever a escolha a qualquer momento. Aceitar e rejeitar têm a mesma apresentação. A escolha, versão e data ficam no armazenamento local por até 180 dias, sem identificador pessoal. Armazenamento indisponível: a escolha vale somente na página aberta.
- Revogação: bloqueia imediatamente o ID com `ga-disable`, remove cookies `_ga` acessíveis ao site e recarrega a página para descarregar a tag e seus ouvintes. Outras abas reagem à mudança. Preferências expiradas ou inválidas voltam a exigir escolha.
- A configuração envia somente caminhos públicos aprovados (`/`, `/politica-de-privacidade`, `/termos-de-uso`), sem parâmetros ou fragmentos, título genérico e somente a origem do referenciador. O único evento personalizado é `whatsapp_click`, descrito abaixo. Não há captura de mensagens, formulários, user-ID, dados clínicos ou conversões presumidas. Os links entre as páginas realizam navegação de documento, inicializando uma tag por página.
- Cookies de Analytics têm prazo configurado de 180 dias. Os prazos internos de retenção da propriedade precisam ser definidos no Google pelo responsável.
- Google Signals e personalização publicitária são desativados também pelo código. Dados de idade/interesses podem não estar disponíveis e não são garantidos. A localização fornecida pelo Google é aproximada e pode estar sujeita a limites de privacidade. Bloqueadores e rejeição reduzem os totais; nenhum dado real foi confirmado nesta implementação.
- A origem é preservada em nível de domínio. Parâmetros UTM e identificadores de campanha não são encaminhados: a atribuição detalhada de campanhas fica limitada por essa proteção.

## Validação após publicar

Validação local concluída em 02/11/2026: `npm run check` e `npm run build` aprovados; testes em navegador contra o build de produção aprovaram ausência de chamadas ao Google antes do aceite e depois da rejeição, tag única após aceite, configurações de privacidade anteriores à inicialização, URLs sem parâmetros/fragmentos, persistência, revogação com remoção dos cookies, novo aceite, sincronização entre abas e tratamento de armazenamento bloqueado ou preferências inválidas/expiradas. Aviso conferido em 1280×800 e 390×844 e navegado por teclado. A tag do Google foi interceptada localmente nos testes; nenhuma visita de teste foi enviada à propriedade e não houve confirmação de estatísticas reais.

Em janela anônima, verificar zero solicitações ao Google antes da aceitação e após rejeitar. Aceitar, confirmar uma tag com o ID correto e um pageview no modo de depuração ou Tempo real; revogar e confirmar ausência de novas coletas após o recarregamento. Conferir novamente a medição otimizada e os destinos no painel: suas configurações remotas podem mudar independentemente do código.

## Evento `whatsapp_click`

Único parâmetro de evento adicionado pelo site: `button_location`. Valores dos quatro links atuais:

| Seção/botão | Valor |
| --- | --- |
| Cabeçalho — Primeiro contato | `header` |
| Abertura — Agendar uma conversa | `hero` |
| Como funciona — Agendar uma conversa | `attendance` |
| Contato — Conversar pelo WhatsApp | `contact` |

`data-analytics-location` identifica explicitamente cada link. Um único ouvinte delegado, com limpeza no desmontar, atende `click` e o `auxclick` do botão do meio. `closest('a[href]')` contempla os ícones e spans internos sem duplicar o evento. Links adicionados dinamicamente também são detectados pelos destinos `https://wa.me`, `https://api.whatsapp.com/send` ou protocolo `whatsapp:`. Localizações não aprovadas ou ausentes recebem `other`; os valores também admitem `footer`, `floating` e `about` para links futuros. Não foram inventados botões nessas seções.

A fonte de verdade é a mesma preferência de `AnalyticsConsent`: em cada clique são verificados o estado atual, a validade temporal da preferência salva (ou a escolha em memória se o armazenamento falhou) e o bloqueio de medição. Existir `window.gtag` não é prova de consentimento. Não são registrados hover, rolagem, simples visualização nem cliques de telefone ou de redes sociais.

O envio utiliza `sendGAEvent('event', 'whatsapp_click', { button_location })`. O código não repassa `href`, telefone, texto do botão, mensagem pré-preenchida nem conteúdo clínico. Não há histórico local de cliques, cookies adicionais ou fingerprinting implementado pelo site. O GA4 ainda acrescenta seus metadados normais de medição; não se trata de uma ferramenta sem identificadores. O tratamento desses dados exige a avaliação de privacidade da propriedade.

Não há `preventDefault`, espera por retorno, callback de navegação ou atraso para carregar a tag. Erros no envio são tratados sem bloquear a abertura do destino. Foi removido o antigo sinal local `kleber:contact`, que não transmitia ao GA4, para manter apenas uma via de registro.

### Relatórios no GA4 — configuração manual

1. Após publicar e receber interações consentidas, procurar `whatsapp_click` no relatório **Tempo real**, em contagem de eventos por nome. Nenhum dado real foi confirmado durante a implementação.
2. No relatório **Eventos**, filtrar por esse nome e consultar **Contagem de eventos**. A navegação do painel varia conforme a coleção de relatórios e as permissões da conta.
3. Em **Administrador → Exibição de dados → Definições personalizadas**, criar uma dimensão chamada “Local do botão”, com escopo **Evento** e parâmetro **`button_location`**. A criação exige Editor ou Administrador. Segundo o Google, os dados podem levar 24–48 horas para ficar disponíveis nos relatórios; não presumir preenchimento retroativo.
4. Em uma exploração, usar essa dimensão nas linhas, a contagem de eventos como métrica e o filtro `Nome do evento = whatsapp_click` para comparar as seções.
5. Se o responsável desejar, marcar `whatsapp_click` como **evento principal** no painel de Eventos. Não foi feito por código nem na conta. Isso altera a forma de apresentar a interação; **não** comprova mensagem enviada, consulta agendada, paciente ou receita.

Fontes: [Eventos e contagens](https://support.google.com/analytics/answer/12926615), [dimensões de escopo de evento](https://support.google.com/analytics/answer/14239696), [eventos principais](https://support.google.com/analytics/answer/13128484).

### Testes isolados do evento

Os quatro botões foram acionados em 1280px e 390px, sem escolha, com aceite, com rejeição e após revogação (32 cliques nos botões reais). Foram verificados: um evento por clique aceito e nenhum nos outros estados, valor correto por seção, clique em ícone interno, ativação por Enter, links dinâmicos com fallback seguro e preferência expirada no instante do clique. Os popups mantiveram o destino completo original. Google e WhatsApp foram interceptados pelo ambiente de testes: nenhum evento ou mensagem foi enviado à produção. As páginas legais e a minimização das URLs das duas ferramentas também foram testadas.

Referências: [Next.js](https://nextjs.org/docs/app/guides/third-party-libraries#google-analytics), [configuração GA4](https://developers.google.com/analytics/devguides/collection/ga4/reference/config), [privacidade do Google tag](https://developers.google.com/tag-platform/security/guides/privacy), [medição otimizada](https://support.google.com/analytics/answer/9216061?hl=pt-BR), [orientações ANPD](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-emite-recomendacoes-para-adequacao-da-pratica-de-coleta-de-cookies-do-portal-gov.br).
