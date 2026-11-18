# KLEBER — RELATÓRIO PARA FRIDAY

18/11/2026 · Pronto para revisão local.

**DIAGNÓSTICO**

Domínio confirmado: https://www.psicanalistaklebermoreira.com.br/. Next.js 16.4.4, React 19.3, TypeScript e App Router; três páginas públicas estáticas. Manual oficial consultado; Ficha Individual não localizada. Git inicialmente limpo, branch `main`.

P0: nenhum bloqueio observado. P1: canonicals e sitemap ausentes. P2: faltavam robots, compartilhamento social e dados estruturados. Produção também retornava 404 em robots/sitemap. HTTP e domínio sem www já redirecionam para HTTPS/www.

**CORREÇÕES**

Domínio centralizado, canonical própria nas três páginas, Open Graph/Twitter e grafo WebSite/WebPage/Person/Service. Sitemap inclui as três URLs, sem datas artificiais. Conteúdo aprovado, design e Analytics preservados.

Arquivos: `lib/site.ts`, `lib/seo.ts`, `app/layout.tsx`, `app/page.tsx`, `app/politica-de-privacidade/page.tsx`, `app/termos-de-uso/page.tsx`, `app/robots.ts`, `app/sitemap.ts`, `package.json`, `scripts/verify-seo.mjs` e este relatório.

**GOOGLE E IA**

Robots permite acesso geral, incluindo Googlebot, Bingbot e OAI-SearchBot; política anterior de treinamento preservada. Busca e treinamento são controles independentes ([OpenAI](https://developers.openai.com/api/docs/bots)). Requisições com esses nomes retornaram 200; isso não comprova acesso pelas redes reais dos bots. Sem auditoria administrativa de CDN/firewall ou confirmação de indexação. Atendimento exclusivamente online; sem endereço ou SEO local inventado.

**TESTES**

`npm run build`, `npm run check`, `npm run test:seo -- http://127.0.0.1:3218` e `git diff --check`: aprovados; 113 verificações de HTTP, HTML inicial, metadados, JSON-LD, links, imagens, bots e 404. Lint e suíte anterior inexistentes.

Mobile/desktop sem transbordamento; menu/Escape funcionais. Axe: zero violações automáticas; contraste parcialmente inconclusivo. GA4 simulado: zero scripts antes/rejeição, uma configuração após aceite, evento WhatsApp apenas com seção. Configurações externas do GA4 não auditadas. Sem CWV de campo/INP representativo.

**PENDÊNCIAS**

Após aprovação/publicação, responsável: confirmar propriedade no Search Console, enviar `/sitemap.xml`, inspecionar home, solicitar indexação das URLs e acompanhar Indexação/CWV. DNS exige autorização. Verificar/importar propriedade no Bing Webmaster Tools e enviar sitemap; IndexNow adiado pelo baixo volume estático.

Recomendar Next.js ≥16.4.5: dois avisos moderados ([A](https://github.com/vercel/next.js/security/advisories/GHSA-mfr8-8qww-v76h), [B](https://github.com/vercel/next.js/security/advisories/GHSA-vc7v-qv4w-wrv8)); padrões afetados não encontrados. Validar identificação profissional pendente na auditoria anterior.

**PUBLICAÇÃO**

`main`, alterações locais sem commit. Sem push, merge, deploy ou mudanças externas. Revisão pela Friday e aprovação aplicável precedem publicação e nova validação pública.
