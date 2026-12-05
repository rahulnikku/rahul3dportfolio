const projects = [
  {
    number: "01",
    title: "KANGAN",
    category: "Product Visualization",
    year: "2026",
    image: "/images/kangan.jpg",
    description: "A detailed jewelry visualization focused on premium materials, refined reflections and studio lighting."
  },
  {
    number: "02",
    title: "CAP",
    category: "Product Visualization",
    year: "2026",
    image: "/images/cap.jpg",
    description: "A product study exploring material definition, surface details and controlled lighting."
  },
  {
    number: "03",
    title: "LAMP",
    category: "Product Visualization",
    year: "2026",
    image: "/images/lamp.jpg",
    description: "A modern product visualization with a clean composition and cinematic presentation."
  },
  {
    number: "04",
    title: "CAMERA",
    category: "Product Visualization",
    year: "2026",
    image: "/images/camera.jpg",
    description: "A hard-surface product study highlighting geometry, materials and realistic rendering."
  }
];

const tools = ["Autodesk Maya", "Substance 3D Painter", "Unreal Engine", "Adobe Photoshop", "After Effects"];

export default function Home() {
  return (
    <main>
      <header className="nav wrap">
        <a className="brand" href="#">RAHUL<span>.</span></a>
        <nav>
          <a href="#work">WORKS</a>
          <a href="#about">ABOUT</a>
          <a href="#process">PROCESS</a>
          <a href="#contact">CONTACT</a>
        </nav>
        <a className="nav-cta" href="mailto:rahulnikku26@gmail.com">LET&apos;S TALK ↗</a>
      </header>

      <section className="hero wrap">
        <div className="hero-top"><span>PORTFOLIO / 2026</span><span>NEW DELHI, INDIA</span></div>
        <p className="eyebrow">HELLO, I&apos;M</p>
        <h1>RAHUL<br /><span>SHARMA</span></h1>
        <div className="hero-bottom">
          <div>
            <p className="role">3D ARTIST <i>—</i> VISUALIZER</p>
            <p className="intro">I create photorealistic 3D models, product visualizations and high-quality renders that bring concepts to life with detail, realism and purpose.</p>
          </div>
          <a className="round-link" href="#work" aria-label="Explore selected work">↓<small>EXPLORE<br />WORK</small></a>
        </div>
        <div className="hero-line"><span>MODELING</span><span>LOOK DEVELOPMENT</span><span>LIGHTING & RENDERING</span></div>
      </section>

      <section className="work-section section wrap" id="work">
        <div className="section-head">
          <div><p className="eyebrow">01 / SELECTED WORK</p><h2>FEATURED<br /><em>PROJECTS.</em></h2></div>
          <p className="section-note">A selection of product visuals and 3D explorations, built with a focus on detail, material and light.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project" key={project.number}>
              <a className="project-image" href={`mailto:rahulnikku26@gmail.com?subject=${encodeURIComponent("Enquiry about " + project.title)}`}>
                <img src={project.image} alt={`${project.title} 3D project`} />
                <span className="image-arrow">↗</span>
              </a>
              <div className="project-meta"><span>{project.number} / {project.category}</span><span>{project.year}</span></div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
        <p className="image-tip">Replace the sample project images in <code>public/images</code> with your own renders.</p>
      </section>

      <section className="about-section section" id="about">
        <div className="wrap about-grid">
          <div><p className="eyebrow">02 / A LITTLE ABOUT ME</p><h2>TURNING IDEAS<br />INTO <em>REALITY.</em></h2></div>
          <div className="about-copy">
            <p className="lead">Passionate about turning ideas into realistic 3D visuals.</p>
            <p>I&apos;m a detail-oriented 3D Artist focused on high/low-poly modeling, UV unwrapping, PBR texturing, lighting and realistic rendering. I enjoy building hard-surface props, product assets and cinematic environments with clean geometry and strong visual presentation.</p>
            <div className="education"><span>EDUCATION</span><div><strong>Advanced Program in Animation</strong><small>With Unreal Engine</small><strong>Diploma — Arena Animation</strong></div></div>
          </div>
        </div>
      </section>

      <section className="skills-section section wrap">
        <div className="section-head"><div><p className="eyebrow">03 / MY TOOLKIT</p><h2>TOOLS &<br /><em>SKILLS.</em></h2></div><p className="section-note">The tools I use to shape, texture, light and present 3D ideas.</p></div>
        <div className="tool-list">{tools.map((tool, i) => <div className="tool" key={tool}><span>0{i + 1}</span><strong>{tool}</strong><span>↗</span></div>)}</div>
        <div className="skill-tags"><span>HARD-SURFACE DESIGN</span><span>PBR MATERIAL & LOOKDEV</span><span>CINEMATIC VISUALIZATION</span><span>PRODUCT RENDERING</span></div>
      </section>

      <section className="process-section section" id="process">
        <div className="wrap">
          <div className="section-head"><div><p className="eyebrow">04 / HOW I WORK</p><h2>MY <em>PROCESS.</em></h2></div><p className="section-note">A simple, thoughtful workflow from the first idea to the final frame.</p></div>
          <div className="process-grid">
            {[
              ["01","Concept","Understanding the idea and requirements."],
              ["02","Modeling","Creating detailed and optimized 3D models."],
              ["03","Texturing","Applying high-quality materials and textures."],
              ["04","Lighting","Building the right atmosphere and mood."],
              ["05","Rendering","Producing polished, high-quality visuals."],
              ["06","Post Production","Final touch-ups and color grading."]
            ].map(([n,t,d]) => <div className="process-card" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="services-section section wrap">
        <p className="eyebrow">05 / WHAT I DO</p><h2>MY <em>SERVICES.</em></h2>
        <div className="service-list">{["Product Visualization","3D Modeling","PBR Texturing & Look Development","Lighting & Rendering","3D Animation"].map((s,i)=><div className="service" key={s}><span>0{i+1}</span><strong>{s}</strong><span>↗</span></div>)}</div>
      </section>

      <footer className="footer" id="contact">
        <div className="wrap">
          <p className="eyebrow">06 / HAVE A PROJECT IN MIND?</p>
          <h2>LET&apos;S MAKE<br /><em>SOMETHING.</em></h2>
          <a className="email-link" href="mailto:rahulnikku26@gmail.com">rahulnikku26@gmail.com ↗</a>
          <div className="footer-bottom"><div><strong>RAHUL SHARMA</strong><span>3D ARTIST & VISUALIZER</span></div><div><span>NEW DELHI, INDIA</span><a href="tel:+919625827303">+91 96258 27303</a></div><a href="#">BACK TO TOP ↑</a><span>© 2026 RAHUL SHARMA</span></div>
        </div>
      </footer>
    </main>
  );
}