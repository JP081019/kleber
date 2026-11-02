"use client";

import { useEffect, useRef, useState } from "react";
import { navigation, whatsappUrl, trackContact } from "@/lib/site";
import { Brand } from "./Brand";

export function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function keyboard(event: KeyboardEvent) {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
      if (event.key === "Tab" && menu.current) {
        const items = [trigger.current, ...Array.from(menu.current.querySelectorAll<HTMLAnchorElement>("a"))].filter(Boolean) as HTMLElement[];
        if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items.at(-1)?.focus(); }
        else if (!event.shiftKey && document.activeElement === items.at(-1)) { event.preventDefault(); items[0]?.focus(); }
      }
    }
    document.addEventListener("keydown", keyboard);
    return () => document.removeEventListener("keydown", keyboard);
  }, [open]);
  return <header className="header">
    <Brand />
    <button ref={trigger} className="menu-toggle" aria-controls="main-menu" aria-expanded={open} aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)}><i className={`bi bi-${open ? "x-lg" : "list"}`} aria-hidden="true" /></button>
    <nav ref={menu} id="main-menu" className={open ? "navigation open" : "navigation"} aria-label="Navegação principal">
      {navigation.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="nav-cta" onClick={() => { setOpen(false); trackContact(); }}>Primeiro contato <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>
    </nav>
  </header>;
}

export function Motion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach(element => { observer.observe(element); element.classList.add("reveal-ready"); });
    const hero = document.querySelector<HTMLElement>(".hero-type");
    let frame = 0;
    const update = () => {
      frame = 0;
      document.documentElement.classList.toggle("scrolled", window.scrollY > 28);
      if (hero && window.scrollY < window.innerHeight) hero.style.setProperty("--drift", `${Math.min(window.scrollY * 0.045, 32)}px`);
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update(); window.addEventListener("scroll", scroll, { passive: true });
    const change = () => { if (preference.matches) { observer.disconnect(); document.querySelectorAll(".reveal-ready").forEach(el => el.classList.add("visible")); hero?.style.setProperty("--drift", "0px"); } };
    preference.addEventListener("change", change);
    return () => { observer.disconnect(); window.removeEventListener("scroll", scroll); preference.removeEventListener("change", change); cancelAnimationFrame(frame); };
  }, []);
  return null;
}

const approaches = [
  { name: "Freud", lead: "O que se repete também pode ser escutado.", text: "O inconsciente, a transferência e os conflitos ajudam a olhar para aquilo que aparece nas relações e nas repetições. A elaboração abre espaço para construir outros sentidos para o vivido." },
  { name: "Ferenczi", lead: "A confiança faz parte do trabalho.", text: "O olhar para o trauma e o desmentido — quando uma experiência é negada ou desacreditada — destaca a importância da presença, da confiança e do cuidado na relação terapêutica." },
  { name: "Winnicott", lead: "Um ambiente em que seja possível ser.", text: "O ambiente, a dependência e o amadurecimento convidam a pensar nas condições que favorecem a autonomia e uma existência mais espontânea, respeitando o tempo de cada pessoa." },
  { name: "Carl Rogers", lead: "A qualidade do encontro importa.", text: "Em diálogo com a base psicanalítica, a presença e a autenticidade ajudam a sustentar um encontro humano, com atenção à experiência singular de quem procura a clínica." },
];

export function Approaches() {
  const [active, setActive] = useState(0);
  return <section id="abordagem" className="section approaches">
    <div className="section-label"><span>Uma clínica em diálogo</span><span>Referências</span></div>
    <div className="approach-heading" data-reveal><h2>Uma base.<br />Diferentes interlocutores.</h2><p>A prática tem base psicanalítica e encontra, em diferentes autores, perguntas que ampliam a escuta.</p></div>
    <div className="approach-layout" data-reveal>
      <div className="approach-choices">{approaches.map((item, i) => <div key={item.name} className={`approach-item ${active === i ? "active" : ""}`}>
        <h3><button id={`approach-button-${i}`} aria-expanded={active === i} aria-controls={`approach-panel-${i}`} onClick={() => setActive(active === i ? -1 : i)}><span>{item.name}</span><i className={`bi bi-${active === i ? "dash" : "plus"}`} aria-hidden="true" /></button></h3>
        <div id={`approach-panel-${i}`} role="region" aria-labelledby={`approach-button-${i}`} hidden={active !== i} className="approach-panel"><h4>{item.lead}</h4><p>{item.text}</p><a className="text-link" href="#atendimento">Conhecer o atendimento <i className="bi bi-arrow-right" aria-hidden="true" /></a></div>
      </div>)}</div>
      <aside className="approach-aside"><span className="tiny">Escuta, encontro, singularidade.</span><p>“São referências que não formam um modelo fechado, mas interlocutores na construção de uma clínica própria.”</p></aside>
    </div>
  </section>;
}

export function ContactAction({ label = "Conversar pelo WhatsApp", className = "" }: { label?: string; className?: string }) {
  return <a className={`button ${className}`} href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={trackContact}><i className="bi bi-whatsapp" aria-hidden="true" />{label}<i className="bi bi-arrow-up-right" aria-hidden="true" /></a>;
}
