import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import {
  COURSEWORK,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  TECHNICAL_HIGHLIGHTS,
  type ProjectItem,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { Reveal } from './components/Reveal';
import { GithubIcon, LinkedinIcon } from './components/BrandIcons';

type ProjectFilter = 'All' | ProjectItem['category'];

const FILTER_OPTIONS: ProjectFilter[] = ['All', 'Full-Stack', 'Marketplace', 'Frontend & UI'];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div id="top" className="page-shell">
        <Navbar />

        <main id="main-content">
          {/* Hero */}
          <section className="hero">
            <div className="container">
              <div className="hero-grid">
                <div className="hero-content">
                  <p className="hero-eyebrow mono">{PROFILE.role}</p>

                  <h1 className="hero-title">{PROFILE.name}</h1>

                  <p className="hero-bio">{PROFILE.summary}</p>

                  <div className="hero-actions">
                    <a href="#projects" className="btn btn-primary">
                      View Projects
                      <ArrowUpRight size={15} />
                    </a>
                    <a href="#contact" className="btn btn-secondary">
                      Contact
                    </a>
                  </div>

                  <div className="hero-links">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-link"
                    >
                      <GithubIcon size={15} />
                      GitHub
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-link"
                    >
                      <LinkedinIcon size={15} />
                      LinkedIn
                    </a>
                    <a href={`mailto:${PROFILE.email}`} className="inline-link">
                      <Mail size={15} />
                      {PROFILE.email}
                    </a>
                    <span className="hero-location">
                      <MapPin size={14} />
                      {PROFILE.location}
                    </span>
                  </div>
                </div>

                <aside className="hero-bento" aria-label="Technical overview">
                  <div className="hero-bento-row">
                    <span className="hero-bento-label mono">Primary Stack</span>
                    <span className="hero-bento-value">
                      React 19 · Node / Express · Flask · PostgreSQL · Supabase
                    </span>
                  </div>
                  <div className="hero-bento-row">
                    <span className="hero-bento-label mono">Security &amp; Data</span>
                    <span className="hero-bento-value">
                      httpOnly JWT · RBAC · PostgreSQL RLS · FOR UPDATE locks
                    </span>
                  </div>
                  <div className="hero-bento-row">
                    <span className="hero-bento-label mono">Testing</span>
                    <span className="hero-bento-value">
                      19+ integration test files against real HTTP &amp; PostgreSQL
                    </span>
                  </div>
                  <div className="hero-bento-row">
                    <span className="hero-bento-label mono">Education</span>
                    <span className="hero-bento-value">
                      B.C.A. (2023–2026) · M.C.A. (Expected 2028), Panjab University
                    </span>
                  </div>
                </aside>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="section-block">
            <div className="container">
              <div className="section-header-row">
                <div>
                  <span className="section-kicker">Projects</span>
                  <h2 className="section-title">Selected work</h2>
                  <p className="section-subtitle">
                    Production-oriented applications built with React, Express, Flask, PostgreSQL,
                    and Supabase.
                  </p>
                </div>

                <div className="filter-bar" role="group" aria-label="Filter projects">
                  {FILTER_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`filter-pill ${activeFilter === option ? 'filter-pill-active' : ''}`}
                      onClick={() => setActiveFilter(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="projects-list">
                {filteredProjects.map((project, index) => (
                  <Reveal key={project.id} delay={index * 0.04} className="project-row">
                    <div className="project-row-main">
                      <div className="project-row-header">
                        <div>
                          <h3 className="project-title">
                            {project.title}
                            <span className="project-subtitle-sep"> — {project.subtitle}</span>
                          </h3>
                        </div>
                        <span className="mono project-year">{project.year}</span>
                      </div>

                      <p className="project-summary">{project.summary}</p>

                      <ul className="project-bullets">
                        {project.highlights.slice(0, 3).map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>

                      <div className="project-row-footer">
                        <div className="tag-row">
                          {project.stack.map((tech) => (
                            <span key={tech} className="tag">
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="project-actions">
                          <button
                            type="button"
                            className="text-action"
                            onClick={() => setSelectedProject(project)}
                          >
                            Architecture & Details
                            <ArrowUpRight size={14} />
                          </button>
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="text-action"
                          >
                            <GithubIcon size={14} />
                            GitHub
                          </a>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="section-block">
            <div className="container">
              <span className="section-kicker">Technical Skills</span>
              <h2 className="section-title">Stack &amp; tooling</h2>

              <div className="skills-table">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.id} className="skills-row">
                    <div className="skills-category">{group.title}</div>
                    <div className="skills-items">
                      {group.items.map((item) => (
                        <span key={item} className="tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Technical Highlights */}
          <section id="highlights" className="section-block">
            <div className="container">
              <div className="two-col-section">
                <div>
                  <span className="section-kicker">Technical Highlights</span>
                  <h2 className="section-title">Engineering focus</h2>
                </div>

                <ul className="highlights-list">
                  {TECHNICAL_HIGHLIGHTS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Education & Coursework */}
          <section id="education" className="section-block">
            <div className="container">
              <div className="two-col-section">
                <div>
                  <span className="section-kicker">Education</span>
                  <h2 className="section-title">Academic background</h2>

                  <div className="edu-list">
                    {EDUCATION.map((edu) => (
                      <div key={edu.shortDegree} className="edu-row">
                        <div className="edu-row-top">
                          <h3 className="edu-degree">
                            {edu.shortDegree} ({edu.degree})
                          </h3>
                          <span className="mono edu-period">{edu.period}</span>
                        </div>
                        <p className="edu-school">
                          {edu.institution}, {edu.location}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="section-kicker">Coursework</span>
                  <h2 className="section-title">Relevant subjects</h2>

                  <div className="coursework-tags">
                    {COURSEWORK.map((course) => (
                      <span key={course} className="tag">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact */}
          <ContactSection />
        </main>

        <Footer />
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </MotionConfig>
  );
}
