// Inserir apenas dados reais aprovados pelo profissional.
export const site = {
  name: "Kleber Moreira",
  url: "https://www.psicanalistaklebermoreira.com.br",
  whatsapp: "5583994131568",
  whatsappLabel: "(83) 99413-1568",
  instagram: "https://www.instagram.com/kleber_moreira_terapeuta/",
  linktree: "https://linktr.ee/klebermoreirateo",
  assets: { logo: "/brand/logo-kleber-v1.webp", socialImage: "/images/kleber/kleber-sobre.jpeg", portrait: "/images/kleber/kleber-sobre-v1.webp", online: "/images/kleber/kleber-online-v1.webp", editorial: "/images/kleber/kleber-editorial-v1.webp", jpcreative: "/brand/jp-creative-v1.webp" },
};

export const navigation = [["Clínica", "clinica"], ["Sobre", "sobre"], ["Como funciona", "atendimento"], ["Contato", "contato"]];
export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Olá, Kleber. Gostaria de agendar uma conversa sobre o atendimento.")}`;
