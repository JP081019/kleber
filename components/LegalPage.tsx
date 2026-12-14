import type { ReactNode } from "react";
import { Brand } from "./Brand";

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="header legal-header"><Brand href="/#inicio" /><a className="text-link" href="/">Voltar ao site</a></header>
    <main id="conteudo" tabIndex={-1} className="legal-content">
      <nav className="legal-breadcrumb" aria-label="Trilha de navegação"><a href="/">Início</a><span aria-hidden="true"> / </span><span aria-current="page">{title}</span></nav>
      <h1>{title}</h1>
      <p className="legal-date">Atualizado em 2 de novembro de 2026.</p>
      {children}
    </main>
    <footer className="footer legal-footer"><nav className="footer-nav" aria-label="Navegação do rodapé">
      <a href="/">Página inicial</a>
      <a href="/politica-de-privacidade">Política de Privacidade</a>
      <a href="/termos-de-uso">Termos de Uso</a>
    </nav></footer>
  </>;
}
