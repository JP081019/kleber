import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "/politica-de-privacidade",
  "Política de Privacidade | Kleber Moreira",
  "Saiba como o site de Kleber Moreira trata dados e cookies, como gerenciar suas preferências e qual canal usar para dúvidas de privacidade.",
);

export default function PrivacyPolicy() {
  return <LegalPage title="Política de Privacidade">
    <section aria-labelledby="privacidade-site"><h2 id="privacidade-site">1. Sobre este site</h2>
      <p>Este site apresenta o trabalho de Kleber Moreira e informações sobre atendimento on-line para adultos. Esta política descreve a navegação no site e os meios de contato aqui divulgados. Ela não substitui as informações e os acordos próprios do atendimento clínico.</p>
    </section>
    <section aria-labelledby="privacidade-dados"><h2 id="privacidade-dados">2. Dados e finalidades</h2>
      <p>O site não possui formulário de cadastro, área de pacientes, contratação ou pagamento on-line. Para exibir as páginas, a infraestrutura de hospedagem pode processar dados de conexão e requisição, como endereço IP e informações do navegador, para operação e segurança.</p>
      <p>As ferramentas de análise ajudam a entender o acesso às páginas, a origem do tráfego, os dispositivos e a localização aproximada disponibilizada pelos fornecedores. Não há coleta de relatos clínicos, nomes, telefones ou mensagens por eventos de Analytics implementados neste site.</p>
    </section>
    <section aria-labelledby="privacidade-analytics"><h2 id="privacidade-analytics">3. Google Analytics e Vercel Analytics</h2>
      <p>O Google Analytics 4 só é carregado depois que você aceita os cookies analíticos. A configuração do site exclui parâmetros e fragmentos da URL enviada, utiliza título genérico e limita o referenciador à sua origem. Google Signals e personalização publicitária não são habilitados pelo código.</p>
      <p>Com seu consentimento, o evento <code>whatsapp_click</code> registra apenas que houve um clique e a seção do botão. Ele não envia o número, a mensagem ou o endereço completo do link. Um clique não comprova envio de mensagem, agendamento ou realização de atendimento.</p>
      <p>O Vercel Web Analytics permanece ativo para estatísticas agregadas de navegação, independentemente da escolha dos cookies do Google. Segundo a documentação da Vercel, essa ferramenta não utiliza cookies para identificar visitantes. O código também remove parâmetros e fragmentos das URLs encaminhadas a essa ferramenta.</p>
      <p>Consulte as informações dos fornecedores: <a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR" rel="noreferrer">Google</a> e <a href="https://vercel.com/docs/analytics/privacy-policy" rel="noreferrer">Vercel Web Analytics</a>.</p>
    </section>
    <section aria-labelledby="privacidade-cookies"><h2 id="privacidade-cookies">4. Cookies e suas preferências</h2>
      <p>Você pode aceitar ou rejeitar os cookies do Google Analytics sem perder acesso ao conteúdo. O botão “Preferências de cookies”, disponível nas páginas do site, permite alterar a escolha. Fechar o aviso ou continuar navegando não significa consentir.</p>
      <p>A escolha e sua data ficam no armazenamento local do navegador por até 180 dias. Esse registro não contém histórico de cliques nem identificador pessoal. Quando o armazenamento está indisponível, a escolha vale apenas na página aberta.</p>
      <p>Os cookies do Google Analytics, como <code>_ga</code> e <code>_ga_M3KQV63TWH</code>, têm prazo configurado de 180 dias, que pode ser renovado com o uso consentido. Ao rejeitar depois de aceitar, o site bloqueia novas medições, tenta remover os cookies analíticos acessíveis no domínio e recarrega a página. Isso não apaga automaticamente dados já processados pelos fornecedores.</p>
    </section>
    <section aria-labelledby="privacidade-contato"><h2 id="privacidade-contato">5. Contato e links externos</h2>
      <p>Os botões de WhatsApp abrem um serviço externo, com o número profissional e uma mensagem inicial pré-preenchida. A mensagem só é enviada quando você decide enviá-la no WhatsApp. O site não lê o conteúdo da conversa.</p>
      <p>Nome, telefone e outras informações que você compartilhe nessa conversa passam a integrar o contato com o profissional e o uso do próprio WhatsApp, sujeito às regras desse serviço. Evite enviar documentos ou informações sensíveis no primeiro contato sem necessidade. O tratamento de informações clínicas e os acordos do atendimento devem ser esclarecidos diretamente com o profissional.</p>
      <p>Links para Instagram, Linktree e outros sites também têm políticas próprias. A navegação nesses serviços não é controlada por este site.</p>
    </section>
    <section aria-labelledby="privacidade-compartilhamento"><h2 id="privacidade-compartilhamento">6. Fornecedores, conservação e segurança</h2>
      <p>A hospedagem utiliza a Vercel; a análise consentida utiliza o Google. Esses fornecedores podem processar dados em outros países, conforme seus contratos e políticas. A existência desses serviços não elimina a necessidade de medidas de segurança e de avaliação das condições de transferência internacional.</p>
      <p>Os prazos de 180 dias descritos acima se referem à preferência no navegador e à configuração dos cookies. Eles não definem os prazos de retenção internos do Google, da Vercel ou das conversas de contato. Informações sobre a conservação dos seus dados podem ser solicitadas pelo canal abaixo, considerando a finalidade e as obrigações aplicáveis.</p>
      <p>Não envie dados de saúde em endereços de páginas ou parâmetros de links. Nenhuma tecnologia oferece segurança absoluta.</p>
    </section>
    <section aria-labelledby="privacidade-direitos"><h2 id="privacidade-direitos">7. Seus direitos e como solicitar informações</h2>
      <p>Conforme a LGPD e as condições aplicáveis a cada tratamento, você pode solicitar confirmação e acesso aos dados, correção, informações sobre compartilhamento, anonimização, bloqueio ou eliminação de dados inadequados, portabilidade quando cabível e revogação do consentimento. Também pode pedir esclarecimentos sobre as consequências de não consentir e peticionar à Autoridade Nacional de Proteção de Dados.</p>
      <p>Para tratar de privacidade e exercer seus direitos, use o canal profissional já divulgado: <a href={`tel:+${site.whatsapp}`}>{site.whatsappLabel}</a>, também disponível no WhatsApp. Indique que sua solicitação é sobre proteção de dados, sem enviar dados clínicos ou documentos desnecessários. A revogação dos cookies do Google também pode ser feita diretamente no botão “Preferências de cookies”.</p>
    </section>
    <section aria-labelledby="privacidade-alteracoes"><h2 id="privacidade-alteracoes">8. Alterações</h2>
      <p>Esta política deve acompanhar mudanças nas funcionalidades e no tratamento de dados. A data no início da página identifica sua atualização. Consulte também os <a href="/termos-de-uso">Termos de Uso</a>.</p>
    </section>
  </LegalPage>;
}
