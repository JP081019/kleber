# Auditoria técnica, privacidade e acessibilidade — Kleber Moreira

Data: 2 de novembro de 2026. Escopo: código local do site institucional em Next.js, suas três páginas públicas e testes do build de produção em navegador. Inclui a solicitação complementar de rastrear cliques no WhatsApp por seção. Não houve commit, push, deploy, alteração administrativa do GA4 ou envio de eventos de teste à propriedade real.

Este relatório identifica evidências técnicas e pendências administrativas. Não é parecer jurídico, certificação WCAG ou declaração de conformidade integral com a LGPD. Configurações internas de Google, Vercel, WhatsApp e atendimento clínico não foram auditadas por acesso às contas.

## 1. Implementações concluídas

### Privacidade e navegação institucional

- Criadas `/politica-de-privacidade` e `/termos-de-uso`, com títulos próprios, navegação de retorno, estrutura semântica e a tipografia/paleta existentes. Ambas têm links permanentes no rodapé; o aviso de cookies aponta para a política.
- A política explica hospedagem, ferramentas de análise, armazenamento local, cookies, contatos externos, direitos e o canal profissional já divulgado. Não foram inventados documentos, registro profissional, endereço, e-mail, encarregado ou prazo de retenção de conversas.
- Os termos descrevem o caráter informativo, limites do conteúdo, uso de materiais e links externos. Não prometem resultados, não substituem contrato clínico e não afastam direitos legais. São adequados ao caráter institucional identificado, sujeitos à revisão do responsável.
- Nenhum checkout, formulário, pagamento ou contratação on-line foi encontrado. Não foi criada página de reembolso/cancelamento, nem formulário novo.

### Analytics e minimização

- Mantida uma integração GA4 (`G-M3KQV63TWH`) e uma integração Vercel. O GA4 não carrega sem aceite válido; a Vercel permanece independente e essa distinção ficou explícita no aviso e na política. A ausência de cookies na Vercel não equivale, por si só, à dispensa de toda análise de base legal.
- Preferência existente reaproveitada, sem segundo banner ou segunda fonte de consentimento. Aceite e rejeição têm a mesma apresentação; ignorar/fechar o aviso não autoriza coleta. Revogação, validade, armazenamento indisponível e sincronização entre abas foram testados.
- O GA4 envia somente caminhos públicos aprovados, sem query ou hash, título genérico e origem do referenciador. A Vercel ganhou `beforeSend` que elimina query/hash/credenciais e bloqueia URLs de caminhos não aprovados. Isso protege os campos controlados pela integração; não garante eliminação dos dados técnicos de conexão ou de logs dos fornecedores.
- Implementado `whatsapp_click` com **apenas `button_location` como parâmetro personalizado**. Os quatro botões atuais usam `header`, `hero`, `attendance` e `contact`. Não há botões de WhatsApp no rodapé, flutuante ou na seção Sobre; nenhum foi criado para gerar métricas.
- Um único mecanismo delegado em `AnalyticsConsent` reconhece links e seus elementos internos, incluindo links dinâmicos. Atributos explícitos identificam a seção; valores ausentes/não aprovados viram `other`. O antigo sinal local sem integração GA4 foi removido para evitar vias paralelas.
- A permissão é conferida no instante do clique, inclusive sua validade e alterações em outra aba. Existir `gtag` não basta. O envio utiliza `sendGAEvent`, sem número, mensagem, URL, texto clínico ou identificador próprio; falhas não bloqueiam a navegação. Não há espera, cookies extras, histórico individual de cliques ou fingerprinting implementado pelo site.
- Google Signals e personalização de anúncios continuam desativados pelo código. O responsável confirmou que a medição otimizada está desligada na propriedade; a conta não foi acessada para confirmação independente.
- `docs/analytics.md` explica contagens, dimensão de evento `button_location`, exploração por seção e marcação opcional como evento principal. Nenhuma configuração administrativa foi alterada. Cliques não comprovam mensagens, agendamentos, pacientes ou faturamento.

### Acessibilidade e apresentação

- Corrigido um landmark complementar desnecessário dentro de uma região nomeada; seu conteúdo e apresentação foram preservados.
- Removido o ciclo artificial de Tab no menu de navegação não modal. Tab segue a ordem natural, o menu fecha quando o foco sai e Escape retorna ao acionador.
- O destino de “Pular para o conteúdo” aceita foco programático. O aviso pode ser fechado por Escape e recolhe quando o foco segue para conteúdo externo, sem aceitar cookies; isso evita que o painel cubra controles focados. O botão permanente permite reabri-lo.
- Reforçados os indicadores de foco com duas cores para fundos claros/escuros. Reservado espaço inferior no rodapé para o botão fixo de preferências.
- Identificado contraste insuficiente de **4,42:1** no texto do botão de contato durante hover. A mistura de 5% do creme existente no fundo azul elevou o contraste medido no navegador para **4,64:1**. A paleta base, fontes, imagens e textos clínicos não foram trocados.
- Redução de movimento já existia no CSS e foi preservada; o código de rolagem também deixa de atualizar a animação quando essa preferência está ativa.
- As fotografias foram inspecionadas visualmente. Os textos alternativos existentes descrevem o retrato, a tela de videochamada e a foto ao ar livre; foram mantidos. O símbolo da marca usa `alt=""` porque o link já tem nome acessível e texto; o crédito da agência mantém identificação própria.

### Segurança e dependências

- A instalação inicial do Next.js 16.3.8 estava no intervalo afetado por avisos críticos de segurança. `next` e `@next/third-parties` foram atualizados para **16.4.4**, sem nova biblioteca funcional e sem migração de dados. Build e fluxos antigos/novos passaram após a atualização.
- `npm audit` passou de uma dependência com alerta crítico (três avisos associados ao Next.js) para **zero vulnerabilidades reportadas**. Isso não prova ausência de todas as falhas nem demonstra que os avisos eram exploráveis neste site: suas condições específicas variam.
- Adicionados `Referrer-Policy: strict-origin` para reduzir exposição de caminho/query em referenciadores e `X-Content-Type-Options: nosniff`. Os dois cabeçalhos foram confirmados na resposta local de produção. Nenhuma CSP ampla foi inventada e nenhuma integração legítima foi bloqueada.
- Não foram encontrados formulários, chamadas de API de negócio, logging próprio de contatos ou arquivos `.env` rastreados entre os nomes inspecionados. Não foram lidos nem publicados valores de segredos. Logs e permissões das contas dos fornecedores dependem de revisão administrativa.
- A alteração de versões é reversível em dependências e lock, sem dados a restaurar. Uma eventual regressão deve ser tratada em ambiente isolado; retornar a versões vulneráveis não é solução recomendada para produção. O código remoto não foi atualizado nesta tarefa.

### Arquivos alterados/criados nesta auditoria

| Arquivo | Alteração |
| --- | --- |
| `app/politica-de-privacidade/page.tsx` | Nova política e metadados |
| `app/termos-de-uso/page.tsx` | Novos termos e metadados |
| `components/LegalPage.tsx` | Estrutura comum das duas páginas, reaproveitando a marca |
| `app/page.tsx` | Links legais, foco do conteúdo e identificação de três botões |
| `components/Experience.tsx` | Identificação do botão do cabeçalho, teclado do menu, landmark e redução de movimento |
| `components/Brand.tsx` | Destino opcional para reutilizar a marca nas páginas legais; padrão da home preservado |
| `components/AnalyticsConsent.tsx` | Evento consentido, transparência, URLs aprovadas e teclado/foco |
| `components/WebAnalytics.tsx` | Uma instância Vercel com minimização de URL |
| `app/layout.tsx` | Conecta o wrapper Vercel, preservando a única integração |
| `app/globals.css` | Foco, contraste de hover, espaço do rodapé e páginas legais |
| `lib/site.ts` | Remoção do sinal antigo de contato, substituído pelo único listener |
| `next.config.mjs` | Dois cabeçalhos de segurança/privacidade |
| `package.json`, `package-lock.json` | Atualização justificada de segurança |
| `docs/analytics.md` | Configuração, evento, parâmetros, relatórios e testes |
| `docs/auditoria-site.md` | Este relatório |

O componente e o módulo CSS de consentimento já existiam no início desta auditoria, provenientes da tarefa anterior. Alterações anteriores não foram descartadas. Os testes de navegador e capturas foram executados como artefatos locais de verificação, sem instalar axe ou Playwright nas dependências do site.

## 2. Pontos já adequados e preservados

| Critério solicitado | Prioridade / situação |
| --- | --- |
| 1. Política de Privacidade | **Alta**: página e links implementados; confirmação administrativa/jurídica ainda necessária |
| 2. Termos de Uso | **Média**: página institucional simples criada; sem contrato clínico presumido |
| 3. Cookies e preferências | **Alta**: opt-in GA4, rejeição livre, revogação e persistência existentes preservados e testados; informação sobre Vercel ampliada |
| 4. Reembolso/cancelamento | **Não aplicável ao fluxo técnico atual**: sem venda/checkout/contratação on-line; acordos clínicos externos devem ter condições reais próprias |
| 5. Formulários e LGPD | **Não aplicável a formulários**: nenhum localizado; links WhatsApp preservados sem criar captura adicional |
| 6. Minimização | **Alta**: URLs protegidas nas duas integrações, nenhum dado clínico/parâmetro de contato no evento; logs de infraestrutura não auditados |
| 7. Rastreamento | **Alta**: uma tag GA4 e uma Vercel; evento por seção e consentimento testados; painel remoto não acessado |
| 8. Acessibilidade | **Média**: correções de semântica e foco; zero violações automáticas nas condições verificadas, sem certificação de conformidade |
| 9. Alternativas das imagens | **Baixa**: descrições úteis e símbolo decorativo preservados; nenhuma imagem sem `alt` nas páginas testadas |
| 10. Contraste/legibilidade | **Média**: hover 4,42 → 4,64:1; creme/azul-marinho 10,25:1 e creme/oliva 5,22:1; revisão dos casos inconclusivos do banner |
| 11. Teclado | **Média**: menu sem ciclo de Tab, Escape, skip link e escolhas do aviso verificados |
| 12. Depoimentos/avaliações | **Sem achado**: não foram encontrados relatos de pacientes ou avaliações; citações editoriais não foram tratadas como testemunhos |
| 13. Promessas/alegações | **Sem promessa taxativa identificada na revisão técnica**: texto já ressalva possibilidades, não etapas fixas ou resultados garantidos; aprovação clínica continua sendo do profissional |
| 14. Direitos autorais | **Alta pendente**: licenças das fontes/ícones verificáveis; procedência e autorização das fotografias/logos não comprovadas por documentos |
| 15. Identificação profissional | **Alta pendente**: nome profissional, atuação, público e canais presentes; uso de “Psicólogo” requer confirmar registro e identificação exigível |
| 16. LGPD | **Alta pendente administrativa/jurídica**: medidas técnicas e transparência melhoradas; não constituem conformidade integral |
| 17. Riscos operacionais/jurídicos | **Crítica corrigida no código local**: dependência vulnerável atualizada; publicação da correção e pendências abaixo continuam necessárias |

Outros pontos preservados: um `h1` por página, títulos das seções, `lang="pt-BR"`, ícones decorativos ocultos de leitores de tela, controles nativos, acordeão com `aria-expanded` e regiões identificadas, imagens com dimensões/layout reservado, fontes locais e regras de movimento reduzido. As qualificações, telefone, mensagem inicial, fotografias, conteúdo clínico e destinos dos quatro links não foram alterados.

## 3. Pendências de confirmação

### Alta — identificação e publicidade profissional

O conteúdo existente apresenta “José Kleber Moreira Teotonio · Psicólogo e psicanalista” e menciona formação em Psicologia. Não foi encontrado CRP. O solicitante informou que não tem esse dado consigo. **Não foi inventado nem removido o título profissional.** Confirmar com Kleber nome para identificação, CRP/UF, número e enquadramento atual dos serviços; validar a apresentação conforme as normas profissionais aplicáveis. O artigo 20 do Código de Ética de Psicologia prevê identificação em publicidade profissional. Essa constatação não é uma decisão sobre a habilitação individual de Kleber.

### Alta — privacidade e organização

- Confirmar quem exerce juridicamente o papel de controlador e a identificação necessária, sem divulgar documentos pessoais adicionais sem autorização.
- Validar o atendimento de solicitações de titulares pelo telefone/WhatsApp existente. O site oferece esse contato; não foi criado e-mail ou encarregado fictício. Definir procedimento e responsáveis internos para receber e responder solicitações.
- Confirmar as bases legais adequadas a hospedagem/segurança, análise agregada Vercel, contato pré-contratual e eventual tratamento clínico sensível. O GA4 tem opt-in explícito; isso não resolve automaticamente as outras finalidades. Não foi proclamado legítimo interesse para dados de saúde nem utilizado consentimento analítico como autorização clínica.
- Definir e documentar retenção real de mensagens, registros de atendimento, logs, backups e dados nas contas Google/Vercel. **180 dias no navegador não são prazo universal de retenção.**
- Revisar operadores, contratos, acessos, autenticação das contas e mecanismos aplicáveis a transferências internacionais. Verificar configurações de retenção, destinos e recursos publicitários no Google. A medição otimizada deve permanecer desativada para não capturar links de WhatsApp automaticamente.
- Submeter os textos públicos à revisão do profissional e, quando necessário, orientação jurídica. Eles descrevem o que pôde ser verificado e não substituem informações específicas do serviço clínico.

### Alta — direitos de imagem e marca

As cinco imagens estão em `public`, mas não foram localizados comprovantes de origem/licença no conjunto inspecionado. O nome do arquivo e sua presença no repositório não comprovam que o cliente forneceu ou autorizou a imagem. Solicitar comprovação de autoria/licenciamento e uso de imagem para:

| Recurso | Situação |
| --- | --- |
| `public/images/kleber/kleber-sobre.jpeg` | Retrato; confirmar autoria e autorização |
| `public/images/kleber/kleber-online.jpeg` | Composição/tela de videochamada; confirmar origem e direitos dos elementos |
| `public/images/kleber/kleber-editorial.jpeg` | Fotografia externa; confirmar autoria e autorização |
| `public/brand/logo-kleber.jpeg` | Marca local; confirmar autorização e versão aprovada |
| `public/brand/Identidade Minimalista JP Creative.png` | Marca da agência; confirmar autorização/contrato |

Fontes `@fontsource/cal-sans`, `@fontsource/andika` e `@fontsource/marck-script`: pacotes instalados 5.3.0, licença **OFL-1.1**, arquivos `LICENSE` presentes. `bootstrap-icons` 1.13.1: licença **MIT**, `LICENSE` presente. Conservar os avisos e cumprir as licenças na distribuição; essas verificações não se estendem às fotografias ou às marcas.

### Média — prestação clínica e uso de métricas

Confirmar conteúdo sobre formação, trajetória, modalidade, duração/frequência e limites do atendimento com o profissional, sem inferir validação por esta auditoria. Definir cancelamento/reembolso e demais condições no contexto real do serviço, caso haja contratação fora do site. Se forem acrescentados formulários, pagamentos, depoimentos ou integrações, revisar privacidade e publicidade antes de publicar.

Registrar `button_location` como dimensão personalizada de escopo de evento no GA4 se quiser comparações por seção. A eventual marcação de `whatsapp_click` como evento principal é administrativa e opcional. Não interpretar clique como conversão clínica.

### Baixa — continuidade de verificação

Complementar a auditoria com uso real de leitor de tela, diferentes navegadores/dispositivos e revisão periódica de dependências. Não houve teste assistivo NVDA/VoiceOver, pentest, auditoria das contas ou validação dos processos clínicos. Ajustes de segurança feitos localmente só alcançam o domínio público depois de publicados.

## 4. Validação e limites

| Verificação | Resultado |
| --- | --- |
| TypeScript — `npm run check` | Aprovado |
| Build — `npm run build` | Aprovado em Next.js 16.4.4; home, política e termos pré-renderizados |
| `npm audit` | Zero vulnerabilidades reportadas no conjunto instalado após a atualização |
| `git diff --check` | Sem erros de espaços/brancos |
| axe-core 4.11.4 | Seis combinações: três páginas × larguras 1280/390; **zero violações** nas regras WCAG 2 A/AA, 2.1 A/AA, 2.2 AA e boas práticas executadas |
| Limites do axe | Alguns textos do aviso tiveram contraste inconclusivo por sobreposição do painel com a página; fundo opaco e cores foram conferidos visualmente/no código. Resultados automáticos não substituem auditoria integral |
| Contraste manual | Marinho/creme 10,25:1, oliva/creme 5,22:1; hover do contato corrigido e medido no navegador em 4,64:1 |
| Responsividade | Home e páginas legais em 1280/390; reflow legal em 320; sem rolagem horizontal nas condições testadas; capturas inspecionadas |
| Teclado | Menu aberto/fechado, saída natural por Tab, Escape/foco do acionador e preferências de cookies aprovados; links acionáveis por Enter |
| GA4 sem escolha/rejeitado | Nenhuma tag/solicitação Google nos testes |
| GA4 aceito | Uma tag e uma configuração; defaults de privacidade anteriores à configuração |
| Revogação | Bloqueio de novos eventos, remoção dos cookies `_ga` simulados acessíveis, recarga, sincronização entre abas e novo aceite aprovados |
| Armazenamento/validade | Escolha expirada, malformada, com data futura e armazenamento indisponível: bloqueio por padrão, sem aceite presumido |
| WhatsApp | **32 cliques** nos quatro links reais, em desktop/mobile e quatro estados de consentimento; exatamente um evento por clique aceito, nenhum nos demais, parâmetros corretos e destino completo preservado |
| Casos adicionais do evento | Ícone interno, Enter, link dinâmico, localização inválida → `other`, expiração no instante do clique; aprovados |
| Vercel | Uma tag; `beforeSend` remove query/hash e rejeita caminho não aprovado; preservada independentemente do GA4 |
| Cabeçalhos HTTP | `strict-origin` e `nosniff` confirmados no servidor local de produção |
| Console | Sem erros de execução/console observados nos cenários do evento; serviços externos estavam simulados |
| Dados reais | Google e WhatsApp interceptados nos testes; **nenhum evento de teste transmitido à propriedade** e nenhuma estatística real afirmada |

Antes de publicar: revisar os textos e pendências administrativas de alta prioridade, confirmar a identificação profissional e direitos dos recursos, manter a medição otimizada desligada e decidir a configuração da dimensão personalizada. Depois de um deploy autorizado, validar cabeçalhos, navegação e recebimento de interações reais consentidas no ambiente público. Não foi feito deploy nesta tarefa.

### Referências consultadas

- [LGPD — texto atualizado na Câmara dos Deputados](https://www2.camara.leg.br/legin/fed/lei/2018/lei-13709-14-agosto-2018-787077-normaatualizada-pl.html), especialmente princípios, consentimento, direitos e regras para dados sensíveis. O acesso ao Planalto foi bloqueado; foi usada a fonte legislativa oficial alternativa.
- [ANPD — recomendações sobre cookies](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-emite-recomendacoes-para-adequacao-da-pratica-de-coleta-de-cookies-do-portal-gov.br).
- [CFP — Código de Ética Profissional, art. 20](https://site.cfp.org.br/wp-content/uploads/2022/05/WEB_29535_Codigo_de_etica_da_profissao_14.04.pdf) e [orientação do CRP sobre publicidade](https://transparencia.cfp.org.br/crp10/pergunta-frequente/publicidade-profissional/).
- [WCAG 2.2 — referência W3C](https://www.w3.org/WAI/WCAG22/quickref/), [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) e [limitações/ferramenta axe-core](https://github.com/dequelabs/axe-core).
- [Privacidade Vercel Web Analytics](https://vercel.com/docs/analytics/privacy-policy), [configuração GA4](https://developers.google.com/analytics/devguides/collection/ga4/reference/config) e [privacidade do Google tag](https://developers.google.com/tag-platform/security/guides/privacy).
- Avisos de segurança do Next.js: [otimização de imagens](https://github.com/advisories/GHSA-2464-fhr4-w9xw), [Server Actions](https://github.com/advisories/GHSA-p3m5-59mp-jv5r) e [`use cache`](https://github.com/advisories/GHSA-673q-mjm6-r5xr). Intervalos afetados e correções foram conferidos; não foram executados exploits.
- Guias locais da versão instalada em `node_modules/next/dist/docs/` sobre layouts/páginas, bibliotecas de terceiros e cabeçalhos de resposta.
