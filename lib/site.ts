// Inserir apenas dados reais aprovados pelo profissional.
export const site = {
  name: "Kleber Moreira",
  whatsapp: "5583994131568",
  whatsappLabel: "(83) 99413-1568",
  instagram: "https://www.instagram.com/kleber_moreira_terapeuta/",
  linktree: "https://linktr.ee/klebermoreirateo",
  assets: { logo: "/brand/logo-kleber.jpeg", portrait: "/images/kleber/kleber-sobre.jpeg", online: "/images/kleber/kleber-online.jpeg", editorial: "/images/kleber/kleber-editorial.jpeg", jpcreative: "/brand/Identidade Minimalista JP Creative.png" },
};

export const navigation = [["Clínica", "clinica"], ["Sobre", "sobre"], ["Como funciona", "atendimento"], ["Contato", "contato"]];
export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá, Kleber. Gostaria de agendar uma conversa sobre o atendimento.")}`;

// Ponto de integração futuro; nenhuma ferramenta de rastreamento é carregada.
export function trackContact() {
  window.dispatchEvent(new CustomEvent("kleber:contact", { detail: { channel: "whatsapp", location: "contact" } }));
}
