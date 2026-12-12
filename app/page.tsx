"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Code2,
  Layers3,
  Sparkles,
  Menu,
  X,
  Mouse,
  Terminal,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Secure Notes",
    category: "FULL-STACK APPLICATION",
    description:
      "A private note-taking platform that allows tutors to securely create, manage, edit and delete student progress notes.",
    tech: ["Next.js", "Supabase", "TypeScript"],
    link: "https://secure-notes-sc7y.vercel.app/login",
    type: "Featured project",
  },
  {
    number: "02",
    name: "ReNewYou",
    category: "COMMUNITY PLATFORM",
    description:
      "A supportive digital space designed to help people share recovery experiences, connect with others and access guidance.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "",
    type: "Web experience",
  },
  {
    number: "03",
    name: "SEPTA",
    category: "CORPORATE WEBSITE",
    description:
      "A modern website concept for a technology company offering software, mobile application and web development services.",
    tech: ["Next.js", "CSS", "Responsive Design"],
    link: "",
    type: "Web design",
  },
  {
    number: "04",
    name: "Weather App",
    category: "WEATHER APPLICATION",
    description:
      "A responsive weather application concept designed to make weather information simple and accessible.",
    tech: ["Next.js", "API Integration", "CSS"],
    link: "",
    type: "Web application",
  },
];

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Supabase",
  "Git & GitHub",
  "Responsive Design",
  "API Integration",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          D<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {["Home", "About", "Projects", "Skills", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}

          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Let's Talk <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>

      <section className="hero section" id="home">
        <div className="hero-background">
          <div className="hero-grid-pattern" />
          <div className="hero-glow" />
        </div>

        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            Open to opportunities
          </div>

          <p className="eyebrow">HELLO, WORLD. I'M</p>

          <h1>
            Darasimi
            <br />
            <span>Ajayi.</span>
          </h1>

          <div className="hero-role">
            <span className="role-line" />
            <h2>Software Developer</h2>
            <span className="role-dot">·</span>
            <p>Creative Thinker</p>
          </div>

          <p className="hero-description">
            I build modern digital experiences that solve problems,
            connect people and make everyday life easier. I believe
            every great idea deserves to become something real.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-button">
              Let's Connect
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/Darasimi-47"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              <span className="social-text-icon">GH</span>
              <span>GitHub</span>
            </a>

            <a
              href="mailto:Samuelajayioluwadarasimi@gmail.com"
              aria-label="Send email"
            >
              <Mail size={18} />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-label label-top">
            <span className="label-dot" />
            BUILDING THE FUTURE
          </div>

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />

          <div className="code-card">
            <div className="code-header">
              <div className="window-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="file-name">developer.js</span>
              <Terminal size={15} />
            </div>

            <div className="code-content">
              <p>
                <span className="code-purple">const</span> developer = {"{"}
              </p>
              <p className="indent">
                name: <span className="code-green">'Darasimi'</span>,
              </p>
              <p className="indent">
                role: <span className="code-green">'Developer'</span>,
              </p>
              <p className="indent">
                passion: <span className="code-green">'Building ideas'</span>,
              </p>
              <p className="indent">
                mindset: <span className="code-green">'Always learning'</span>
              </p>
              <p>{"};"}</p>
              <br />
              <p>
                <span className="code-purple">function</span>{" "}
                <span className="code-blue">createFuture</span>() {"{"}
              </p>
              <p className="indent">
                return <span className="code-green">'Something amazing'</span>;
              </p>
              <p>{"}"}</p>
              <p className="code-cursor">_</p>
            </div>

            <div className="code-footer">
              <span><span className="status-dot" /> All systems learning</span>
              <span>JS</span>
            </div>
          </div>

          <div className="floating-icon icon-one"><Code2 /></div>
          <div className="floating-icon icon-two"><Sparkles /></div>
          <div className="floating-icon icon-three"><Layers3 /></div>

          <div className="visual-label label-bottom">
            <span>IDEAS</span>
            <span className="label-arrow">↗</span>
            <span>INTO REALITY</span>
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          <Mouse size={16} />
          <span>Scroll to explore</span>
        </a>

        <div className="hero-index">01 — 05</div>
      </section>

      <section className="section about-section" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / ABOUT ME</p>
          <h2>
            Turning ideas into
            <br />
            <span>digital reality.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <p className="about-lead">
              I'm Darasimi, an aspiring software developer passionate
              about technology, creativity and building solutions that
              make a difference.
            </p>

            <p>
              I enjoy exploring how websites and applications work,
              learning new technologies and turning ideas into practical
              digital experiences.
            </p>

            <p>
              My goal is to keep growing, improve my craft and create
              products that people genuinely find useful.
            </p>

            <a href="#contact" className="text-link">
              Let's work together <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <span className="stat-number">04</span>
              <span>Projects explored</span>
              <div className="stat-decoration">↗</div>
            </div>

            <div className="stat-card">
              <span className="stat-number">09+</span>
              <span>Technologies learning</span>
              <div className="stat-decoration">↗</div>
            </div>

            <div className="wide-stat">
              <div className="wide-stat-icon"><Sparkles /></div>
              <div>
                <strong>Always learning.</strong>
                <span>Growing one project at a time.</span>
              </div>
              <span className="wide-stat-arrow">↗</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">02 / SELECTED WORK</p>
          <h2>
            Things I've
            <br />
            <span>been building.</span>
          </h2>
          <p className="section-subtitle">
            A collection of projects, ideas and digital experiences
            I've explored along my development journey.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-art">
                <div className="project-art-grid" />
                <span className="project-art-number">{project.number}</span>
                <span className="project-art-type">{project.type}</span>
                <div className="project-art-icon">
                  {project.number === "01" ? <Layers3 /> :
                   project.number === "02" ? <Sparkles /> :
                   project.number === "03" ? <Code2 /> : <Terminal />}
                </div>
                <div className="project-art-glow" />
              </div>

              <div className="project-card-content">
                <div className="project-top">
                  <span className="project-category">{project.category}</span>
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.name}`}
                      className="project-open"
                    >
                      <ArrowUpRight size={19} />
                    </a>
                  ) : (
                    <span className="project-open project-open-disabled">
                      <ArrowUpRight size={19} />
                    </span>
                  )}
                </div>

                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>

                <div className="tech-list">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-bottom">
                  <span>PROJECT {project.number}</span>
                  <span>{project.link ? "VIEW PROJECT ↗" : "PROJECT CONCEPT"}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-heading">
          <p className="eyebrow">03 / MY TOOLKIT</p>
          <h2>
            Tools I use to
            <br />
            <span>create.</span>
          </h2>
        </div>

        <div className="skills-intro">
          <p>
            I'm continuously developing my skills and exploring
            technologies that help me build better digital products.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-item" key={skill}>
              <span className="skill-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="skill-name">{skill}</span>
              <ArrowUpRight size={17} />
            </div>
          ))}
        </div>
      </section>

      <section className="section journey-section">
        <div className="section-heading">
          <p className="eyebrow">04 / MY JOURNEY</p>
          <h2>
            Learning. Building.
            <br />
            <span>Growing.</span>
          </h2>
        </div>

        <div className="journey-card">
          <div className="journey-marker" />
          <div>
            <p className="eyebrow">THE JOURNEY CONTINUES</p>
            <h3>From curiosity to creation.</h3>
            <p>
              Every project is an opportunity to learn something new.
              I'm building my foundation in web development, exploring
              APIs and databases, and developing the confidence to turn
              bigger ideas into reality.
            </p>
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="contact-glow" />
        <p className="eyebrow">05 / GET IN TOUCH</p>
        <h2>
          Have an idea?
          <br />
          Let's <span>build it.</span>
        </h2>
        <p>
          I'm open to learning opportunities, collaborations and exciting
          projects. Let's connect and create something meaningful.
        </p>
        <a
          href="mailto:Samuelajayioluwadarasimi@gmail.com"
          className="primary-button"
        >
          Send Me an Email <ArrowUpRight size={18} />
        </a>

        <div className="contact-decoration">LET'S CREATE SOMETHING GREAT</div>
      </section>

      <footer className="footer">
        <a href="#home" className="logo">D<span>.</span></a>
        <p>Designed & built by Darasimi Ajayi.</p>
        <a
          href="https://github.com/Darasimi-47"
          target="_blank"
          rel="noreferrer"
          className="footer-github"
        >
          GitHub <ArrowUpRight size={14} />
        </a>
        <a href="#home" className="back-to-top">Back to top ↑</a>
      </footer>
    </main>
  );
}