import Image from "next/image";
import { Header, Motion, Approaches, ContactAction } from "@/components/Experience";
import { Brand } from "@/components/Brand";
import { site, navigation } from "@/lib/site";
import { homeStructuredData } from "@/lib/seo";

function Icon({ name }: { name: string }) { return <i className={`bi bi-${name}`} aria-hidden="true" />; }
function Photograph({ src, alt, className }: { src: string; alt: string; className: string }) {
  return <div className={`photograph ${className}`} data-reveal><Image src={src} alt={alt} fill sizes="(max-width: 700px) 100vw, 45vw" /></div>;
}

const journey = [
  ["Falar.", "Dar lugar à sua história, às perguntas, aos conflitos e àquilo que ainda é difícil de nomear."],
  ["Elaborar.", "Retomar experiências e repetições, com tempo e uma escuta que sustenta o trabalho."],
  ["Compreender.", "Construir outros sentidos para o vivido e para os modos de estar consigo e com os outros."],
  ["Escolher novos caminhos.", "Reconhecer limites, possibilidades e a própria participação nas escolhas."],
  ["Viver com mais sentido.", "Abrir espaço para uma existência mais própria, respeitando a singularidade do percurso."],
];

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c") }} />
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header /><Motion />
    <main id="conteudo" tabIndex={-1}>
      <section id="inicio" className="hero">
        <div className="hero-meta entrance"><span>Sou Kleber Moreira — Psicanalista</span><span>Atendimento 100% on-line</span></div>
        <div className="hero-type"><h1><span className="hero-line"><span>A escuta</span></span><span className="hero-line offset"><span>abre caminhos.</span></span><span className="hero-line final"><span>A palavra encontra lugar.</span></span></h1></div>
        <div className="hero-bottom entrance"><a href="#clinica" className="scroll-cue"><Icon name="arrow-down" /><span>Conhecer<br />meu trabalho</span></a><div className="hero-description"><p className="hero-service">Terapia de base psicanalítica para adultos.</p><p>Um espaço de escuta, encontro e elaboração da própria história.</p><div className="hero-actions"><ContactAction label="Agendar uma conversa" analyticsLocation="hero" /><a className="text-link" href="#clinica">Conhecer meu trabalho <Icon name="arrow-right" /></a></div></div></div>
        <div className="hero-end"><span>Presença. Cuidado. Singularidade.</span><span>Cada história tem seu tempo.</span></div>
      </section>

      <section id="clinica" className="section listening">
        <div className="section-label"><span>O lugar do encontro</span><span>Visão clínica</span></div>
        <div className="clinic-intro">
          <p data-reveal>Há momentos em que falar pode fazer diferença.</p>
          <p data-reveal>A escuta abre caminhos.</p>
          <p data-reveal>A palavra encontra lugar.</p>
        </div>
        <div className="listening-top"><h2 data-reveal>A clínica é,<br />antes de tudo,<br />um espaço de escuta<br />e encontro.</h2><div className="listening-copy" data-reveal><p>O sofrimento não está apenas “dentro” do indivíduo. Ele se constitui e se expressa também no corpo, nas relações, na história e nas experiências vividas.</p><p>A terapia pode oferecer um espaço suficientemente seguro para falar, reconhecer o que se sente, compreender repetições e recuperar aspectos da própria história.</p><p>Um trabalho que abre possibilidades de estar consigo e com os outros.</p></div></div>
        <div className="dimensions-group">
          <p className="dimensions-intro" data-reveal>Perceber como as dimensões humanas interagem e se integram.</p>
          <div className="clinical-dimensions" data-reveal><span>Mental</span><span>Física</span><span>Social</span><span>Espiritual</span><p>Nenhuma dimensão ocupa sozinha o centro. O centro nasce do encontro entre elas: corpo, pensamento, vínculos, valores e sentidos de uma vida.</p></div>
        </div>
        <blockquote className="clinical-quote" data-reveal>Não se trata de apagar a história, mas de transformar a relação com aquilo que foi vivido.</blockquote>
      </section>

      <section id="processo" className="section journey"><div className="section-label"><span>Presença para construir juntos</span><span>Processo terapêutico</span></div><div className="journey-layout"><div className="journey-intro" data-reveal><h2>Um trabalho<br />construído<br />a dois.</h2><p>A terapia não é um caminho conduzido pelo terapeuta para o paciente. O terapeuta oferece escuta, presença, continência e um espaço de trabalho. A pessoa traz sua história, perguntas, conflitos, repetições e possibilidades.</p><p>Não ofereço respostas prontas nem digo quem alguém deve ser. Sustento um espaço onde novas perguntas e formas de compreender a própria história possam surgir.</p><a className="text-link" href="#sobre">Conhecer Kleber <Icon name="arrow-right" /></a></div><div className="journey-steps">{journey.map(([word, text], i) => <div className="journey-step" key={word} data-reveal><span className="step-number">0{i + 1}</span><div><h3>{word}</h3><p>{text}</p></div></div>)}</div></div><div className="autonomy" data-reveal><h3>Autonomia não significa autossuficiência.</h3><p>Amadurecer também é poder caminhar com os próprios pés e, quando necessário, pedir uma mão.</p></div><p className="journey-note">Cada percurso é singular. Estas palavras são possibilidades de trabalho, não etapas fixas nem promessas de resultado.</p></section>

      <section id="sobre" className="section about"><div className="section-label"><span>Uma trajetória feita de encontros</span><span>Sobre Kleber</span></div><div className="about-layout"><figure><Photograph src={site.assets.portrait} alt="Kleber Moreira, de camisa verde e óculos, diante de sua biblioteca" className="portrait" /><figcaption>José Kleber Moreira Teotonio · Psicólogo e psicanalista</figcaption></figure><div className="about-copy" data-reveal><span className="tiny">Kleber Moreira</span><h2>Uma pessoa.<br />Muitas histórias<br />de encontro.</h2><p>Sou Kleber Moreira, psicanalista.</p><p>Com mais de 25 anos de formação em psicologia, construí minha trajetória entre a gestão de pessoas, a psicologia organizacional, projetos sociais e a atuação clínica.</p><p>Hoje, dedico-me à clínica psicanalítica com adultos, em atendimentos on-line, acolhendo diferentes formas de sofrimento e processos de transformação.</p><p>Minha prática tem base psicanalítica e dialoga com diferentes autores e perspectivas, mantendo como eixo a escuta, o encontro, o cuidado e a singularidade de cada história.</p><a className="text-link" href="#abordagem">Referências que ampliam a escuta <Icon name="arrow-right" /></a></div></div><div className="clinical-questions" data-reveal><p>Há espaço para falar sobre</p><ul>{["Ansiedade", "Depressão", "Esgotamento", "Luto", "Conflitos relacionais", "Autoconhecimento"].map(item => <li key={item}>{item}</li>)}</ul></div></section>

      <Approaches />

      <section id="atendimento" className="section attendance"><div className="section-label"><span>O primeiro passo é uma conversa</span><span>Como funciona</span></div><div className="attendance-layout"><div className="attendance-copy" data-reveal><h2>A escuta começa<br />antes da<br />primeira sessão.</h2><p>O primeiro contato é uma oportunidade para conversar sobre o que está acontecendo, tirar dúvidas e compreender se o meu trabalho pode fazer sentido para você.</p><dl className="session-facts"><div><dt><Icon name="camera-video" />Formato</dt><dd>100% on-line, pelo Google Meet</dd></div><div><dt><Icon name="person" />Público</dt><dd>Adultos</dd></div><div><dt><Icon name="clock" />Duração</dt><dd>Sessões de 50 minutos</dd></div><div><dt><Icon name="calendar" />Frequência</dt><dd>Mínima de uma sessão semanal</dd></div></dl><ContactAction label="Agendar uma conversa" analyticsLocation="attendance" /></div><Photograph src={site.assets.online} alt="Kleber em uma videochamada, na tela de um notebook em um ambiente reservado" className="online-photo" /></div><div className="attendance-steps">{[
        ["chat", "Primeiro contato", "Envie uma mensagem pelo WhatsApp. Podemos começar pelo que motivou você a procurar atendimento."],
        ["camera-video", "Conversa inicial", "Antes do início do processo, conversamos sobre suas necessidades e os detalhes do atendimento."],
        ["calendar", "Início do percurso", "Combinamos os encontros e construímos o trabalho terapêutico, com continuidade e respeito ao seu tempo."],
      ].map(([icon, title, text], i) => <article key={title} data-reveal><div className="attendance-step-top"><Icon name={icon} /><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div><div className="ethics" data-reveal><Icon name="shield-lock" /><p>O cuidado inclui sigilo, segurança e privacidade. Para o encontro on-line, escolha um ambiente reservado. Formação contínua, supervisão e análise pessoal fazem parte da sustentação da prática clínica.</p></div></section>

      <section className="editorial-pause" aria-label="Uma pausa para a própria história"><Photograph src={site.assets.editorial} alt="Kleber ao ar livre, segurando uma xícara, com a cidade e o céu ao fundo" className="editorial-photo" /><div className="editorial-text" data-reveal><span className="tiny">O vivido pode encontrar outros sentidos.</span><blockquote>Dar espaço<br />à própria história<br />também é<br />cuidar de si.</blockquote><span className="script">Ainda há tempo para começar.</span></div></section>

      <section id="contato" className="section contact"><div className="section-label"><span>Um encontro pode fazer diferença</span><span>Primeiro contato</span></div><div data-reveal><h2>A escuta começa<br />antes da primeira sessão.</h2><div className="contact-bottom"><p className="contact-thought">A escuta abre caminhos.<br />A palavra encontra lugar.</p><div><p>O primeiro contato é uma oportunidade para conversarmos, tirar dúvidas e compreender se esse trabalho pode fazer sentido para você.</p><ContactAction className="contact-button" analyticsLocation="contact" /><a className="contact-number" href={`tel:+${site.whatsapp}`}>{site.whatsappLabel}</a></div></div></div><div className="social-links"><a href={site.instagram} target="_blank" rel="noopener noreferrer"><Icon name="instagram" /> @kleber_moreira_terapeuta <Icon name="arrow-up-right" /></a><a href={site.linktree} target="_blank" rel="noopener noreferrer">Outros caminhos · Linktree <Icon name="arrow-up-right" /></a></div></section>
    </main>
    <footer className="footer"><div className="footer-top"><Brand /><p>Terapia de base psicanalítica para adultos.<br />Atendimento 100% on-line.</p><a className="text-link" href="#inicio">Voltar ao início <Icon name="arrow-up" /></a></div><nav className="footer-nav" aria-label="Navegação do rodapé">{navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}<a href="/politica-de-privacidade">Política de Privacidade</a><a href="/termos-de-uso">Termos de Uso</a></nav><div className="footer-bottom"><span>© {new Date().getFullYear()} Kleber Moreira · Psicanalista.</span><a className="creative-credit" href="https://jpcreative.com.br" target="_blank" rel="noopener noreferrer"><span>Desenvolvido por JP Creative</span><Image src={site.assets.jpcreative} alt="Logo oficial JP Creative" width={150} height={50} /><Icon name="arrow-up-right" /></a></div></footer>
  </>;
}
