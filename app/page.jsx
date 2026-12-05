"use client";
import { useEffect, useState } from "react";

const projects = [
  {n:"01",name:"Kangan",type:"JEWELRY / PRODUCT VISUALIZATION",year:"2026",img:"/images/kangan.jpg",desc:"A refined product study built around intricate detailing, polished metal and controlled studio reflections."},
  {n:"02",name:"Cap",type:"HARD-SURFACE / PRODUCT",year:"2026",img:"/images/cap.jpg",desc:"A material and form exploration with close attention to fabric response, stitching and silhouette."},
  {n:"03",name:"Lamp",type:"PRODUCT / LOOK DEVELOPMENT",year:"2026",img:"/images/lamp.jpg",desc:"A minimal product scene using contrast, warm highlights and a restrained cinematic setup."},
  {n:"04",name:"Camera",type:"HARD-SURFACE / PRODUCT",year:"2026",img:"/images/camera.jpg",desc:"A detailed hard-surface visualization focused on geometry, lens materials and micro surface definition."}
];
const software = ["Maya","Substance 3D Painter","Unreal Engine","Photoshop","Illustrator","Premiere Pro","After Effects","Blender"];
const process = [["01","Concept","Understanding the brief, references and visual direction."],["02","Modeling","Building clean forms, details and production-ready geometry."],["03","Look Development","Creating believable PBR materials and surface response."],["04","Lighting","Shaping the mood with intentional studio or cinematic lighting."],["05","Rendering","Composing the final frame and refining the output."]];

export default function Home(){
  const [scrolled,setScrolled] = useState(false);
  const [active,setActive] = useState("HOME");
  const [cursor,setCursor] = useState({x:-100,y:-100});
  useEffect(()=>{
    const onScroll=()=>setScrolled(window.scrollY>30);
    const onMove=e=>setCursor({x:e.clientX,y:e.clientY});
    window.addEventListener("scroll",onScroll);
    window.addEventListener("mousemove",onMove);
    const sections=["home","about","projects","skills","process","contact"];
    const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id.toUpperCase());}),{threshold:.35});
    sections.forEach(id=>{const el=document.getElementById(id);if(el)observer.observe(el);});
    const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");reveal.unobserve(e.target);}}),{threshold:.12});
    document.querySelectorAll(".reveal").forEach(el=>reveal.observe(el));
    return ()=>{window.removeEventListener("scroll",onScroll);window.removeEventListener("mousemove",onMove);observer.disconnect();reveal.disconnect();};
  },[]);
  return <main>
    <div className="noise"/>
    <div className="cursor" style={{transform:`translate3d(${cursor.x-9}px,${cursor.y-9}px,0)`}}/>
    <header className={`header ${scrolled?"scrolled":""}`}>
      <a className="monogram" href="#home">R<span>S</span><i>.</i></a>
      <nav>{[["HOME","home"],["ABOUT","about"],["PROJECTS","projects"],["SKILLS","skills"],["PROCESS","process"],["CONTACT","contact"]].map(([label,id])=><a className={active===id.toUpperCase()?"active":""} href={`#${id}`} key={id}>{label}</a>)}</nav>
      <a className="header-cta" href="mailto:rahulnikku26@gmail.com">LET&apos;S TALK <b>↗</b></a>
    </header>

    <section className="hero" id="home">
      <div className="hero-visual"><img src="/images/hero-robot.jpg" alt="Cinematic metallic 3D character render"/><div className="hero-glow"/></div>
      <div className="hero-grid"/>
      <div className="hero-content">
        <div className="eyebrow"><span className="dot"/> AVAILABLE FOR CREATIVE PROJECTS <span className="eyebrow-line"/></div>
        <p className="hero-kicker">HELLO, I&apos;M RAHUL SHARMA</p>
        <h1>3D <span>ARTIST</span><i>.</i></h1>
        <p className="hero-sub">Turning ideas into <em>visual reality.</em></p>
        <p className="hero-copy">I craft detailed 3D worlds, product visuals and cinematic imagery — where technical precision meets creative storytelling.</p>
        <div className="hero-actions"><a className="button button-fill" href="#projects">EXPLORE MY WORK <span>↗</span></a><a className="text-link" href="#about">MORE ABOUT ME <span>↓</span></a></div>
      </div>
      <div className="hero-side-note"><span>01 / 06</span><i/> DIGITAL ARTIST & VISUALIZER</div>
      <div className="hero-bottom"><span>HARD-SURFACE DESIGN</span><span>LOOK DEVELOPMENT</span><span>CINEMATIC VISUALIZATION</span><span className="scroll-cue">SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section className="intro section-pad" id="about">
      <div className="section-index reveal"><span>01</span><i/> ABOUT ME</div>
      <div className="intro-grid">
        <div className="intro-art reveal"><img src="/images/sculpture.jpg" alt="Classical sculptural 3D render"/><div className="art-ring ring-one"/><div className="art-ring ring-two"/><span className="art-label">FORM / LIGHT / DETAIL</span></div>
        <div className="intro-copy reveal"><p className="overline">THE ARTIST BEHIND THE PIXELS</p><h2>CRAFTING<br/>VISUAL <em>EXCELLENCE.</em></h2><p className="large-copy">I&apos;m Rahul, a 3D Artist passionate about creating realistic and visually striking experiences.</p><p className="body-copy">My work blends technical skills with creative storytelling — from hard-surface modeling and PBR texturing to lighting, look development and final rendering. I enjoy transforming a simple idea into a visual that feels tangible, considered and memorable.</p><div className="about-facts"><div><span>FOCUS</span><strong>3D / CGI / PRODUCT</strong></div><div><span>EDUCATION</span><strong>ARENA ANIMATION</strong></div><div><span>LOCATION</span><strong>NEW DELHI, INDIA</strong></div></div><a className="under-link" href="#skills">EXPLORE MY SKILLS <b>↗</b></a></div>
      </div>
    </section>

    <section className="projects section-pad" id="projects">
      <div className="section-top reveal"><div><div className="section-index"><span>02</span><i/> SELECTED WORK</div><h2>FEATURED <em>PROJECTS.</em></h2></div><p>A selection of visual explorations, product studies and crafted details. Each frame is built to make the form, material and light feel real.</p></div>
      <div className="project-grid">{projects.map((p,i)=><article className={`project-card reveal p${i+1}`} key={p.n}>
        <a className="project-image" href={`mailto:rahulnikku26@gmail.com?subject=${encodeURIComponent("Project enquiry — "+p.name)}`}><img src={p.img} alt={`${p.name} 3D render`}/><span className="project-overlay"><b>VIEW PROJECT</b><i>↗</i></span><span className="project-number">{p.n}</span></a>
        <div className="project-info"><div><span className="project-type">{p.type}</span><h3>{p.name}<sup>®</sup></h3></div><span className="project-year">{p.year}</span></div><p className="project-desc">{p.desc}</p>
      </article>)}</div>
      <div className="projects-foot"><span>MORE EXPERIMENTS. MORE STORIES.</span><span>04 SELECTED PROJECTS <i>✳</i></span></div>
    </section>

    <section className="skills section-pad" id="skills">
      <div className="section-index reveal"><span>03</span><i/> MY TOOLKIT</div>
      <div className="skills-layout">
        <div className="skills-heading reveal"><p className="overline">TOOLS OF THE TRADE</p><h2>BUILT WITH<br/><em>PRECISION.</em></h2><p className="body-copy">From the first polygon to the final pixel, these are the tools that help me bring ideas to life.</p><div className="skill-stamp">RS<span>3D</span></div></div>
        <div className="software-grid reveal">{software.map((s,i)=><div className="software" key={s}><span className="software-no">0{i+1}</span><div className={`software-mark mark${i+1}`}>{["M","S","U","Ps","Ai","Pr","Ae","◉"][i]}</div><strong>{s}</strong><span className="software-arrow">↗</span></div>)}</div>
      </div>
      <div className="skill-strip"><span>HARD-SURFACE MODELING</span><i/> <span>UV & PBR TEXTURING</span><i/> <span>LIGHTING & RENDERING</span><i/> <span>LOOK DEVELOPMENT</span></div>
    </section>

    <section className="process section-pad" id="process">
      <div className="process-bg"><img src="/images/sneaker.jpg" alt="3D sneaker product render"/></div>
      <div className="process-content">
        <div className="section-index reveal"><span>04</span><i/> THE WORKFLOW</div>
        <div className="section-top reveal"><div><h2>FROM CONCEPT<br/>TO <em>CREATION.</em></h2></div><p>Every strong visual starts with a clear idea and comes to life through a thoughtful process.</p></div>
        <div className="process-list">{process.map(([n,t,d])=><div className="process-row reveal" key={n}><span className="process-no">{n}</span><h3>{t}</h3><p>{d}</p><span className="process-plus">↗</span></div>)}</div>
      </div>
    </section>

    <section className="services section-pad">
      <div className="section-index reveal"><span>05</span><i/> WHAT I CAN DO</div>
      <div className="services-layout"><div className="reveal"><p className="overline">CREATIVE SERVICES</p><h2>MADE TO<br/><em>MAKE AN IMPACT.</em></h2><p className="body-copy">Thoughtful visuals for brands, products and ideas that deserve to stand out.</p></div><div className="service-list reveal">{["3D Product Visualization","Hard-Surface Design","PBR Material & Look Development","Cinematic Visualization","3D Animation"].map((s,i)=><div className="service-row" key={s}><span>0{i+1}</span><strong>{s}</strong><b>↗</b></div>)}</div></div>
    </section>

    <section className="contact" id="contact">
      <div className="contact-art"><img src="/images/studio.jpg" alt="3D artist workstation"/></div><div className="contact-shade"/>
      <div className="contact-content section-pad"><div className="section-index"><span>06</span><i/> GET IN TOUCH</div><p className="overline">HAVE AN IDEA?</p><h2>LET&apos;S CREATE<br/><em>SOMETHING GREAT.</em></h2><a className="contact-mail" href="mailto:rahulnikku26@gmail.com">rahulnikku26@gmail.com <span>↗</span></a><p className="contact-note">Open to collaborations, freelance projects and creative opportunities.</p></div>
    </section>
    <footer className="footer"><a className="monogram" href="#home">R<span>S</span><i>.</i></a><div className="footer-name"><strong>RAHUL SHARMA</strong><span>3D ARTIST / VISUALIZER</span></div><div className="footer-links"><a href="#projects">WORK</a><a href="#about">ABOUT</a><a href="mailto:rahulnikku26@gmail.com">EMAIL ↗</a></div><span className="copyright">© 2026 RAHUL SHARMA. ALL RIGHTS RESERVED.</span><a className="back-top" href="#home">↑</a></footer>
  </main>;
}