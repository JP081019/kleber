import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata(
  "/termos-de-uso",
  "Termos de Uso | Kleber Moreira",
  "Confira a finalidade do site de Kleber Moreira, as condições de uso, os limites das informações publicadas e os canais oficiais de contato.",
);

export default function TermsOfUse() {
  return <LegalPage title="Termos de Uso">
    <section aria-labelledby="termos-finalidade"><h2 id="termos-finalidade">1. Finalidade informativa</h2>
      <p>Este site apresenta o trabalho de Kleber Moreira e informações gerais sobre atendimento on-line para adultos. Seu conteúdo não oferece diagnóstico individual, prescrição ou orientação clínica personalizada e não substitui o acompanhamento por profissional habilitado.</p>
    </section>
    <section aria-labelledby="termos-atendimento"><h2 id="termos-atendimento">2. Contato e atendimento</h2>
      <p>Entrar em contato por um dos canais divulgados não confirma agendamento nem estabelece, por si só, uma relação de atendimento. Disponibilidade, condições, valores e acordos do serviço devem ser tratados diretamente com o profissional.</p>
      <p>O site não realiza contratação ou pagamento on-line. Estes termos não substituem um contrato de prestação de serviços clínicos nem definem condições de cancelamento ou reembolso de um atendimento.</p>
    </section>
    <section aria-labelledby="termos-limites"><h2 id="termos-limites">3. Limites do conteúdo</h2>
      <p>As informações publicadas são gerais e devem ser consideradas no contexto de cada pessoa. Referências a possibilidades do trabalho terapêutico não representam promessa de cura, resultado específico ou sucesso assegurado.</p>
    </section>
    <section aria-labelledby="termos-autoria"><h2 id="termos-autoria">4. Autoria e uso dos materiais</h2>
      <p>Textos, fotografias, marcas e demais materiais podem ser protegidos por direitos autorais e outras regras aplicáveis. Respeite a autoria, as licenças e os usos permitidos por lei. Para utilizações que dependam de autorização, consulte o titular dos direitos. A presença de um material neste site não o torna livre para reprodução comercial.</p>
    </section>
    <section aria-labelledby="termos-externos"><h2 id="termos-externos">5. Links externos</h2>
      <p>O site inclui links para WhatsApp, Instagram, Linktree e outros serviços. Esses ambientes possuem regras, políticas e disponibilidade próprias. Verifique o destino antes de compartilhar informações pessoais. Esses links não dispensam os direitos e responsabilidades previstos na legislação.</p>
    </section>
    <section aria-labelledby="termos-uso"><h2 id="termos-uso">6. Uso responsável</h2>
      <p>Utilize o site e os canais de contato de forma lícita e respeitosa, sem tentar comprometer sua segurança, disponibilidade ou direitos de outras pessoas. Nenhuma disposição destes termos afasta direitos assegurados pela legislação.</p>
    </section>
    <section aria-labelledby="termos-privacidade"><h2 id="termos-privacidade">7. Privacidade e atualizações</h2>
      <p>O uso de dados e das ferramentas de análise está descrito na <a href="/politica-de-privacidade">Política de Privacidade</a>. Você pode rever os cookies analíticos no botão “Preferências de cookies”.</p>
      <p>Estes termos podem ser atualizados para refletir mudanças no site. A data no início desta página identifica a atualização do texto.</p>
    </section>
  </LegalPage>;
}
