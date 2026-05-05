import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const projects = [
  {
    title: "Ecommerce Site",
    type: "Online Store",
    summary:
      "A responsive shopping experience with product discovery, cart flows, checkout-ready screens, and clean inventory presentation.",
    impact: "Built for smooth buying journeys",
    stack: ["React", "JavaScript", "CSS", "API Integration"],
  },
  {
    title: "Farmers App",
    type: "Agritech",
    summary:
      "A practical farming assistant that helps farmers plan activities, track crop needs, and access timely guidance for better yields.",
    impact: "Designed for field decisions",
    stack: ["React", "Node", "Mobile UX", "Data Tools"],
  },
  {
    title: "Tendering Process Website",
    type: "Business Workflow",
    summary:
      "A website that guides people through tender discovery, document preparation, requirements tracking, and submission readiness.",
    impact: "Simplifies complex applications",
    stack: ["React", "Forms", "Content Design", "Workflow UX"],
  },
];

const contacts = [
  {
    label: "GitHub",
    value: "github.com/gathirwa23",
    href: "https://github.com/gathirwa23",
    icon: "github",
  },
  {
    label: "Email",
    value: "davidkibe001@gmail.com",
    href: "mailto:davidkibe001@gmail.com",
    icon: "email",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/david-kibe-7249383bb",
    href: "https://www.linkedin.com/in/david-kibe-7249383bb",
    icon: "linkedin",
  },
  {
    label: "WhatsApp",
    value: "+254 113 797 931",
    href: "https://wa.me/254113797931",
    icon: "whatsapp",
  },
];

const skills = [
  "Frontend architecture",
  "API design",
  "Performance tuning",
  "Cloud infrastructure",
  "Data modeling",
  "Product engineering",
  "Testing strategy",
  "Developer tooling",
];

const timeline = [
  {
    year: "01",
    title: "Discover",
    text: "Map user intent, system boundaries, and the smallest useful release.",
  },
  {
    year: "02",
    title: "Build",
    text: "Ship focused slices with crisp interfaces, tests, and measurable behavior.",
  },
  {
    year: "03",
    title: "Refine",
    text: "Tune the experience with real usage, observability, and honest tradeoffs.",
  },
];

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function App() {
  useReveal();

  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Back to top">
          <span className="brand-mark">SE</span>
          <span>Portfolio</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="terrain" aria-hidden="true">
          <span className="ridge ridge-one"></span>
          <span className="ridge ridge-two"></span>
          <span className="ridge ridge-three"></span>
        </div>

        <div className="hero-copy" data-reveal>
          <p className="eyebrow">Software engineer</p>
          <h1>Kibe</h1>
          <p className="hero-text">
            I design and ship full-stack systems that feel fast, grounded, and
            easy to trust. My work lives where product judgment, clean
            architecture, and careful execution meet.
          </p>
          <div className="hero-actions" aria-label="Portfolio actions">
            <a className="button primary" href="#work">
              View work
            </a>
            <a className="button secondary" href="#contact">
              Get in touch
            </a>
          </div>
        </div>

        <aside className="status-panel" data-reveal>
          <div className="panel-header">
            <span>Current focus</span>
            <span className="pulse" aria-hidden="true"></span>
          </div>
          <div className="metric">
            <strong>2</strong>
            <span>years turning complex domains into clear software</span>
          </div>
          <div className="signal-grid" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, index) => (
              <span key={index}></span>
            ))}
          </div>
        </aside>
      </section>

      <section className="section intro" aria-label="Engineering profile">
        <p data-reveal>
          I enjoy engineering that earns its place: systems that recover well,
          screens that explain themselves, and codebases that are pleasant to
          return to six months later.
        </p>
      </section>

      <section className="section work-section" id="work">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Selected work</p>
          <h2>Projects shaped around clarity, speed, and maintainability.</h2>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => (
            <article
              className="project-card"
              key={project.title}
              data-reveal
              style={{ "--delay": `${index * 90}ms` }}
            >
              <div className="project-meta">
                <span>{project.type}</span>
                <span>{project.impact}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="stack-list" aria-label={`${project.title} stack`}>
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section split" id="skills">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Capabilities</p>
          <h2>Senior enough to simplify, hands-on enough to ship.</h2>
        </div>

        <div className="skill-board" data-reveal>
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="section process">
        <div className="timeline">
          {timeline.map((item) => (
            <article className="timeline-item" key={item.title} data-reveal>
              <span>{item.year}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contact" data-reveal>
        <p className="eyebrow">Available for thoughtful teams</p>
        <h2>Have a product worth making calmer, faster, or more dependable?</h2>
        <div className="contact-grid" aria-label="Contact links">
          {contacts.map((contact) => (
            <a className="contact-link" href={contact.href} key={contact.label}>
              <Icon name={contact.icon} />
              <span>
                <strong>{contact.label}</strong>
                <small>{contact.value}</small>
              </span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

function Icon({ name }) {
  const paths = {
    github: (
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.04 1.53 1.04.89 1.51 2.33 1.08 2.9.82.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.02c.85 0 1.7.11 2.5.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    ),
    email: (
      <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 3.2 8 5.1 8-5.1V7l-8 5.1L4 7v1.2Z" />
    ),
    linkedin: (
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 10h4v11H3V10Zm6.5 0h3.84v1.5h.05c.53-.95 1.84-1.95 3.79-1.95 4.05 0 4.8 2.66 4.8 6.12V21h-4v-4.72c0-1.13-.02-2.58-1.57-2.58-1.57 0-1.81 1.23-1.81 2.5V21h-4V10Z" />
    ),
    whatsapp: (
      <path d="M12.04 2a9.86 9.86 0 0 0-8.46 14.92L2.5 22l5.2-1.36A9.92 9.92 0 1 0 12.04 2Zm0 1.72a8.2 8.2 0 0 1 6.96 12.55 8.19 8.19 0 0 1-10.94 2.62l-.37-.22-3.09.81.82-3-.25-.39a8.14 8.14 0 0 1-1.3-4.42 8.19 8.19 0 0 1 8.17-8.15Zm-3.48 4.3c-.18 0-.46.07-.7.34-.24.27-.92.9-.92 2.19 0 1.29.94 2.54 1.07 2.72.13.18 1.82 2.92 4.5 3.98 2.22.88 2.68.7 3.16.66.48-.04 1.56-.64 1.78-1.25.22-.62.22-1.14.15-1.25-.06-.11-.24-.18-.5-.31-.26-.13-1.56-.77-1.8-.86-.24-.09-.42-.13-.59.13-.18.26-.68.86-.84 1.04-.15.18-.31.2-.57.07-.26-.13-1.1-.41-2.1-1.3-.78-.69-1.3-1.55-1.45-1.81-.15-.26-.02-.4.11-.53.12-.12.26-.31.4-.46.13-.15.18-.26.26-.44.09-.18.04-.33-.02-.46-.06-.13-.59-1.42-.81-1.95-.21-.51-.43-.44-.59-.45h-.5Z" />
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="contact-icon"
      viewBox="0 0 24 24"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

export default App;

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
