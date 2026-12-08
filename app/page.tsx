import { profile } from "@/data/profile";
import { Navbar } from "@/app/components/Navbar";
import { AnimatedHero } from "@/app/components/AnimatedHero";
import { ScrollReveal } from "@/app/components/ScrollReveal";
import { TiltCard } from "@/app/components/TiltCard";
import { Magnetic } from "@/app/components/Magnetic";
import { ContactForm } from "@/app/components/ContactForm";
import { ProjectScreenshot } from "@/app/components/ProjectScreenshot";
import { Footer } from "@/app/components/Footer";
import { CopyEmail } from "@/app/components/CopyEmail";

const skillCategoryMeta: Record<string, { label: string; subtitle: string }> = {
  frontend: {
    label: "Frontend",
    subtitle: "UI architecture, state & responsive design",
  },
  backend: {
    label: "Backend",
    subtitle: "APIs, databases & server-side logic",
  },
  aiTools: {
    label: "AI & Workflow",
    subtitle: "Agentic coding, MCP & review automation",
  },
  tools: {
    label: "Tools & DevOps",
    subtitle: "Containers, CI/CD & developer environment",
  },
};

export default function Home() {
  const {
    personal,
    about,
    skills,
    aiWorkflow,
    experience,
    projects,
    education,
    certifications,
    profiles,
  } = profile;

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "AI Stack", href: "#ai-workflow" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
  ];

  return (
    <div className="portfolio-container">
      <Navbar name={personal.name} links={navLinks} />

      <main className="main-content">
        <AnimatedHero
          name={personal.name}
          location={personal.location}
          roles={personal.roles}
          tagline={personal.tagline}
          description={about}
          marqueeItems={[
            "React",
            "Next.js",
            "TypeScript",
            "Node.js",
            "Redux Toolkit",
            "Tailwind CSS",
            "Express.js",
            "MongoDB",
            "MySQL",
            "Docker",
            "Claude Code",
            "OpenAI Codex",
            "Cursor",
            "MCP Servers",
            "GitHub Actions",
          ]}
          ctaButtons={
            <>
              <Magnetic strength={0.25}>
                <a href="#contact" className="btn-primary">
                  Get in Touch
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a
                  href={profiles.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                  GitHub
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a
                  href={profiles.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  LinkedIn
                </a>
              </Magnetic>
            </>
          }
        />

        <section className="section" id="skills">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-eyebrow">Capabilities</span>
              <h2 className="section-title">Skills &amp; Technologies</h2>
              <p className="section-subtitle">
                Full-stack technologies and modern tooling I use to architect,
                build, and ship scalable web products.
              </p>
            </div>
          </ScrollReveal>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, stack], index) => {
              const meta = skillCategoryMeta[category] ?? {
                label: category,
                subtitle: "",
              };
              return (
                <ScrollReveal key={category} delay={index * 80}>
                  <TiltCard className="skill-card">
                    <div className="skill-card-head">
                      <h3 className="skill-card-title">{meta.label}</h3>
                      {meta.subtitle && (
                        <p className="skill-card-sub">{meta.subtitle}</p>
                      )}
                    </div>
                    <ul className="skills-list">
                      {stack.map((item) => (
                        <li className="skill-tag" key={item}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </TiltCard>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        <section className="section" id="ai-workflow">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-eyebrow">AI-Native Engineering</span>
              <h2 className="section-title">AI Development Stack</h2>
              <p className="section-subtitle">
                Leveraging agentic workflows, MCP servers, and structured review
                loops to ship faster with high code quality.
              </p>
            </div>
          </ScrollReveal>
          <div className="ai-grid">
            {aiWorkflow.map((tool, index) => (
              <ScrollReveal key={tool.name} delay={(index % 3) * 70}>
                <div className="ai-card">
                  <div className="ai-card-dot" aria-hidden="true" />
                  <h3 className="ai-card-title">{tool.name}</h3>
                  <p className="ai-tool-detail">{tool.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-eyebrow">Selected Work</span>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">
                Live applications showcasing clean interfaces, API integrations,
                and full-stack architecture.
              </p>
            </div>
          </ScrollReveal>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <ScrollReveal key={project.name} delay={(index % 2) * 100}>
                <TiltCard className="project-card">
                  <div className="project-preview">
                    <ProjectScreenshot url={project.liveUrl} name={project.name} />
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-preview-badge"
                    >
                      Visit Live
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  </div>
                  <div className="project-card-body">
                    <div className="project-card-header">
                      <h3>{project.name}</h3>
                    </div>
                    <p>{project.description}</p>
                    <div className="project-tech">
                      {project.tech.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-eyebrow">Career</span>
              <h2 className="section-title">Work Experience</h2>
              <p className="section-subtitle">
                Building production software and scalable frontend systems.
              </p>
            </div>
          </ScrollReveal>
          <div className="experience-timeline">
            {experience.map((job, index) => (
              <ScrollReveal key={job.company} delay={index * 100}>
                <div className="experience-item">
                  <div className="timeline-node" aria-hidden="true" />
                  <div className="experience-card">
                    <div className="experience-top">
                      <div>
                        <h3 className="experience-role">{job.role}</h3>
                        <div className="experience-company">
                          {job.url ? (
                            <a
                              href={job.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {job.company}
                            </a>
                          ) : (
                            job.company
                          )}
                        </div>
                      </div>
                      <span className="experience-duration">{job.duration}</span>
                    </div>
                    <ul className="experience-highlights">
                      {job.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="section" id="education">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-eyebrow">Background</span>
              <h2 className="section-title">Education &amp; Certifications</h2>
            </div>
          </ScrollReveal>
          <div className="education-grid">
            {education.map((entry, index) => (
              <ScrollReveal key={entry.institution} delay={index * 90}>
                <div className="education-card">
                  <h3>{entry.institution}</h3>
                  <p>{entry.degree}</p>
                  <span className="cgpa-badge">CGPA {entry.cgpa}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={120}>
            <h3 className="cert-section-title">Certifications</h3>
            <div className="cert-grid">
              {certifications.map((cert) => (
                <div className="cert-item" key={cert}>
                  <span className="cert-check" aria-hidden="true">
                    &#10003;
                  </span>
                  <span>{cert}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        <section className="section contact-section" id="contact">
          <ScrollReveal>
            <div className="section-header">
              <span className="section-eyebrow">Connect</span>
              <h2 className="section-title">Let&apos;s Work Together</h2>
              <p className="section-subtitle">
                Open to frontend and full-stack roles, product builds, and
                collaboration opportunities.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <div className="contact-layout">
              <div className="contact-info">
                <p>
                  Have a project in mind, a role you&apos;d like to discuss, or
                  just want to say hello? Drop a message using the form or reach
                  out directly through any of the links below.
                </p>
                <div className="contact-links">
                  <Magnetic strength={0.2}>
                    <CopyEmail email={personal.email} />
                  </Magnetic>
                  <Magnetic strength={0.2}>
                    <a
                      href={profiles.github.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      GitHub
                    </a>
                  </Magnetic>
                  <Magnetic strength={0.2}>
                    <a
                      href={profiles.linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      LinkedIn
                    </a>
                  </Magnetic>
                </div>
              </div>
              <ContactForm email={personal.email} />
            </div>
          </ScrollReveal>
        </section>
      </main>

      <Footer
        name={personal.name}
        githubUrl={profiles.github.url}
        linkedinUrl={profiles.linkedin.url}
        email={personal.email}
      />
    </div>
  );
}
