
import React from 'react';
import { createRoot } from 'react-dom/client';

import {
  ArrowUpRight,
  ArrowRight,
  Palette,
  Mail,
  Menu,
  X,
  Sparkles,
  MoveUpRight
} from 'lucide-react';

// Actual social media brand icons
import { FaLinkedin, FaGithub } from 'react-icons/fa';

import './styles.css';

const projects = [
  {
    number: '01',
    title: 'Ice Cream',
    type: 'Website design · Visual direction',
    description: 'A playful digital storefront concept bringing a joyful dessert brand to life through color, clear hierarchy and inviting product moments.',
    tag: 'Brand experience',
    tone: 'pink',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=85',
    link: 'https://www.figma.com/design/YyhLx0ffJUrllOJSkYElo9/icecream?node-id=0-1&p=f&t=vO5s6Jmx9O82jYFV-0'
  },
  {
    number: '02',
    title: 'DEMO',
    type: 'Interface exploration · Figma',
    description: 'A UI exploration focused on balanced layouts, purposeful spacing and a consistent visual language across interface elements.',
    tag: 'Interface design',
    tone: 'lavender',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=85',
    link: 'https://www.figma.com/design/8X6anCX7KgQu9qSkRwZzYN/DEMO?node-id=0-1&t=zt7U97Oe99JsB1wH-1'
  },
  {
    number: '03',
    title: 'E-commerce',
    type: 'E-commerce · Product UI',
    description: 'An online shopping experience designed to make product discovery feel simple, visual and easy to navigate.',
    tag: 'E-commerce',
    tone: 'green',
    image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=85',
    link: 'https://www.figma.com/design/m0cX6fYpD6iikt9yrKgw4o/Ecommerce?t=vRQ5lLZ6bovAAM1i-0'
  },
  {
    number: '04',
    title: 'Visual explorations',
    type: 'Packaging & graphic assets',
    description: 'A collection of visual design explorations, product imagery and creative assets from my design practice.',
    tag: 'Visual design',
    tone: 'orange',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=85',
    link: 'https://github.com/salonivj709/Figma-UI-UX-Design'
  }
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const close = () => setMenuOpen(false);

  return (
    <div>
      <header className="nav">
        <a className="brand" href="#home" onClick={close}>
          SV<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#work" onClick={close}>Work</a>
          <a href="#about" onClick={close}>About</a>
          <a href="#skills" onClick={close}>Expertise</a>
          <a href="#contact" onClick={close}>Contact</a>

          <a className="nav-cta" href="mailto:salonivj2002@gmail.com">
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line"></span>
              UI/UX DESIGNER & CREATIVE THINKER
            </div>

            <h1>
              Designing with<br />
              <em>purpose</em>, creating<br />
              with feeling<span className="period">.</span>
            </h1>

            <p className="hero-intro">
              Hi, I’m Saloni — a designer who loves turning ideas into
              thoughtful, intuitive and memorable digital experiences.
            </p>

            <div className="hero-actions">
              <a className="button dark" href="#work">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a className="text-link" href="mailto:salonivj2002@gmail.com">
                Get in touch <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="hero-art">
            <div className="art-orbit orbit-one"></div>
            <div className="art-orbit orbit-two"></div>

            <div className="art-card card-back">
              <span>DESIGN</span>
              <span>THINK</span>
              <span>CREATE</span>
            </div>

            <div className="art-card card-front">
              <div className="sun-shape"></div>
              <div className="art-caption">
                Good design<br />
                <i>feels effortless.</i>
              </div>
              <div className="art-index">SV — 2026</div>
            </div>

            <div className="floating-note note-top">
              <Sparkles size={15} /> Curiosity first
            </div>

            <div className="floating-note note-bottom">
              Made with intention ↗
            </div>
          </div>

          <div className="hero-bottom">
            <span>BASED IN INDIA</span>
            <span>SCROLL TO EXPLORE ↓</span>
            <span>AVAILABLE FOR OPPORTUNITIES</span>
          </div>
        </section>

        {/* INTRO SECTION */}
        <section className="intro-strip">
          <p>
            Good design is not just what you see.<br />
            <em>It’s how it makes you feel.</em>
          </p>
          <span>01 / THE APPROACH</span>
        </section>

        {/* PROJECTS SECTION */}
        <section className="work section-wrap" id="work">
          <div className="section-heading">
            <div>
              <div className="eyebrow">SELECTED PROJECTS</div>
              <h2>
                A few things<br />
                <em>I’ve designed.</em>
              </h2>
            </div>

            <p>
              A selection of interface and visual design explorations.
              Each project is an opportunity to make an experience clearer,
              more useful and more human.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((p) => (
              <article className="project" key={p.number}>
                <a
                  className={`project-image ${p.tone}`}
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={p.image}
                    alt={`${p.title} design`}
                    loading="lazy"
                  />

                  <span className="project-open">
                    <ArrowUpRight />
                  </span>

                  <span className="project-number">
                    {p.number}
                  </span>
                </a>

                <div className="project-meta">
                  <div>
                    <h3>{p.title}</h3>
                    <span>{p.type}</span>
                  </div>

                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${p.title}`}
                  >
                    <MoveUpRight size={20} />
                  </a>
                </div>

                <p className="project-desc">{p.description}</p>
                <span className="project-tag">{p.tag}</span>
              </article>
            ))}
          </div>

          <div className="github-note">
            <span>MORE DESIGN WORK & FILES</span>

            <a
              href="https://github.com/salonivj709/Figma-UI-UX-Design"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore my GitHub repository <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about" id="about">
          <div className="section-wrap about-inner">
            <div className="about-label">
              <div className="eyebrow">A LITTLE ABOUT ME</div>
              <span className="about-mark">S<span>.</span></span>
            </div>

            <div className="about-copy">
              <h2>
                Thoughtful by nature.<br />
                <em>Curious by design.</em>
              </h2>

              <p>
                I’m Saloni Vijay Vargiya, an aspiring UI/UX designer
                interested in the space where creativity meets usability.
                I enjoy exploring layouts, colors, typography and
                interactions to shape digital experiences that feel
                simple and engaging.
              </p>

              <p>
                My approach is grounded in curiosity, attention to detail
                and a belief that every screen should have a clear purpose.
              </p>

              <a
                className="text-link"
                href="https://github.com/salonivj709"
                target="_blank"
                rel="noopener noreferrer"
              >
                See my GitHub <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="skills section-wrap" id="skills">
          <div className="eyebrow">WHAT I BRING TO THE TABLE</div>

          <div className="skills-heading">
            <h2>
              Designing the details.<br />
              <em>Connecting the dots.</em>
            </h2>

            <p>
              From the first rough idea to the final polished screen,
              I enjoy shaping the full experience.
            </p>
          </div>

          <div className="skill-list">
            {[
              'UI design & visual hierarchy',
              'UX thinking & user flows',
              'Wireframing & prototyping',
              'Typography & color systems',
              'Responsive web layouts',
              'Design handoff & collaboration'
            ].map((s, i) => (
              <div className="skill-row" key={s}>
                <span>0{i + 1}</span>
                <h3>{s}</h3>
                <ArrowUpRight size={18} />
              </div>
            ))}
          </div>

          <div className="toolbox">
            <span>TOOLS & TECHNOLOGIES</span>
            <div>
              <b><Palette size={16} /> Figma</b>
              <b>FigJam</b>
              <b>HTML & CSS</b>
              <b>React</b>
              <b>GitHub</b>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact" id="contact">
          <div className="section-wrap contact-inner">
            <div className="eyebrow">HAVE A PROJECT IN MIND?</div>

            <h2>
              Let’s make<br />
              <em>something meaningful.</em>
            </h2>

            <a
              className="contact-email"
              href="mailto:salonivj2002@gmail.com"
            >
              salonivj2002@gmail.com <ArrowUpRight />
            </a>

            <div className="socials">
              <a
                href="https://www.linkedin.com/in/saloni-vijay-4634b1258/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin size={17} /> LinkedIn
              </a>

              <a
                href="https://github.com/salonivj709"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub size={17} /> GitHub
              </a>

              <a href="mailto:salonivj2002@gmail.com">
                <Mail size={17} /> Email
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <a className="brand" href="#home">
          SV<span>.</span>
        </a>

        <span>Designed with curiosity by Saloni Vijay Vargiya</span>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found. Check index.html for id="root".');
}

createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
