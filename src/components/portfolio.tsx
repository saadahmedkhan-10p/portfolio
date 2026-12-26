"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy, Download, Menu, X, Linkedin, Mail, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { profile } from "@/content/profile";
import { experience } from "@/content/experience";
import { skillGroups } from "@/content/skills";
import { featuredProjects } from "@/content/projects";
import { Reveal } from "@/components/reveal";
import { ProjectPreview } from "@/components/project-preview";

const Scene = dynamic(() => import("@/components/scene").then((mod) => mod.Scene), {
  ssr: false,
  loading: () => <div className="scene-placeholder" aria-hidden="true" />
});

const navItems = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Expertise", "#expertise"],
  ["Selected work", "#work"]
];

const proofPoints = [
  { metric: "10+ Years", label: "Across fintech, logistics, and enterprise delivery" },
  { metric: "30–40%", label: "Reduction in manual effort & regression cycle time" },
  { metric: "5+ Lines", label: "Concurrent product lines owned end-to-end" }
];

function formatHighlight(text: string) {
  const parts = text.split(/(\b\d+\+?%?\b)/g);
  return parts.map((part, i) =>
    /^\d+\+?%?$/.test(part) ? <strong key={i}>{part}</strong> : part
  );
}

export function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState(0);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [copied, setCopied] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <main className={recruiterMode ? "is-recruiter" : ""}>
      <header className="site-header">
        <Link href="/" className="wordmark" aria-label="Saad Ahmed Khan home">
          <span className="monogram">SAK</span>
          <span className="wordmark-name">SAAD AHMED KHAN<small>STAFF TEST CONSULTANT</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
          <button
            className={`mode-toggle ${recruiterMode ? "active" : ""}`}
            onClick={() => setRecruiterMode(!recruiterMode)}
            aria-pressed={recruiterMode}
          >
            {recruiterMode ? "Full experience" : "Recruiter view"}
          </button>
          <a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={14} /></a>
        </nav>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} aria-label="Mobile navigation">
            {navItems.map(([label, href]) => <a href={href} key={href} onClick={closeMenu}>{label}</a>)}
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </motion.nav>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {recruiterMode && (
          <motion.section
            className="recruiter-summary section-wrap"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            aria-label="Recruiter executive summary"
          >
            <div className="recruiter-grid">
              <div>
                <span className="recruiter-label">ROLE &amp; TENURE</span>
                <strong>Staff Test Consultant · 10+ yrs</strong>
              </div>
              <div>
                <span className="recruiter-label">CORE STACK</span>
                <strong>Playwright, Cypress, Selenium, TypeScript, JMeter, SQL</strong>
              </div>
              <div>
                <span className="recruiter-label">LOCATION</span>
                <strong>{profile.location} (Remote / Hybrid)</strong>
              </div>
              <div className="recruiter-cta">
                <a className="button-primary" href={profile.cvPath} download><Download size={14} /> Download CV</a>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <section className="hero section-wrap">
        <div className="hero-copy">
          <Reveal>
            <p className="eyebrow"><span className="eyebrow-line" /> QUALITY ENGINEERING / SOFTWARE / AUTOMATION</p>
            <h1>I make software<br /><em>more reliable.</em></h1>
            <p className="hero-description">{profile.summary}</p>
            <div className="hero-actions">
              <a className="button-primary" href="#work">Explore selected work <ArrowUpRight size={16} /></a>
              <a className="button-quiet" href={profile.cvPath} download><Download size={15} /> Download CV</a>
            </div>
          </Reveal>
          <div className="hero-foot">
            <span><MapPin size={13} /> {profile.location}</span>
            <span>10+ YEARS IN QUALITY ENGINEERING</span>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-index">FIG. 01 <span>SYSTEMS / PRECISION</span></div>
          <Scene />
          <div className="art-caption"><span>01 — 03</span><span>EQUILIBRIUM IN DELIVERY</span></div>
        </div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      </section>

      <div className="ticker" aria-label="Areas of focus">
        <div className="ticker-track">
          <span>QUALITY STRATEGY</span><i>✳</i><span>TEST AUTOMATION</span><i>✳</i><span>API &amp; PERFORMANCE</span><i>✳</i><span>AI-AUGMENTED ENGINEERING</span><i>✳</i>
          <span>QUALITY STRATEGY</span><i>✳</i><span>TEST AUTOMATION</span><i>✳</i><span>API &amp; PERFORMANCE</span><i>✳</i><span>AI-AUGMENTED ENGINEERING</span><i>✳</i>
        </div>
      </div>

      <section className="content-section about-section section-wrap" id="about">
        <Reveal className="section-heading">
          <p className="eyebrow">01 / A LITTLE CONTEXT</p>
          <h2>Quality is not a phase.<br /><em>It’s a way of thinking.</em></h2>
        </Reveal>
        <div className="about-grid">
          <Reveal>
            <p className="large-copy">For over ten years, I’ve helped engineering teams turn quality from a late-stage gate into an everyday discipline.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="about-detail">
              <p>My work spans fintech, logistics, and enterprise applications — bringing together test strategy, automation, API contract validation, and performance engineering.</p>
              <p>I’m equally invested in how systems are built: how architectures evolve, how teams review risk, and where AI-assisted workflows can make delivery faster without sacrificing rigor.</p>
              <span className="signature">Saad Ahmed Khan</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="content-section experience-section" id="experience">
        <div className="section-wrap">
          <Reveal className="section-heading section-heading-row">
            <div><p className="eyebrow">02 / CAREER JOURNEY</p><h2>Built through<br /><em>experience.</em></h2></div>
            <p className="section-aside">A decade of learning, testing, and improving how software gets delivered.</p>
          </Reveal>
          <div className="timeline">
            {experience.map((item, index) => {
              const isCurrent = item.period.toLowerCase().includes("present");
              return (
                <Reveal key={item.company} delay={index * 0.06} className="timeline-item">
                  <div className="timeline-date">
                    {item.period}
                    <span>{item.location}</span>
                  </div>
                  <div className={`timeline-marker ${isCurrent ? "is-current" : ""}`}><span /></div>
                  <div className="timeline-body">
                    <div className="timeline-title">
                      <h3>{item.role}</h3>
                      <span className="timeline-company">{item.company}</span>
                    </div>
                    <p>{item.intro}</p>
                    <ul>{item.highlights.map((point) => <li key={point}>{formatHighlight(point)}</li>)}</ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="content-section expertise-section section-wrap" id="expertise">
        <Reveal className="section-heading section-heading-row">
          <div><p className="eyebrow">03 / TECHNICAL EXPERTISE</p><h2>Tools are useful.<br /><em>Judgement matters.</em></h2></div>
          <p className="section-aside">A practical toolkit shaped by the systems and delivery bottlenecks I’ve worked on.</p>
        </Reveal>
        <div className="skills-layout">
          <div className="skill-tabs" role="tablist" aria-label="Technical skill categories">
            {skillGroups.map((group, index) => (
              <button
                key={group.name}
                role="tab"
                aria-selected={activeSkill === index}
                className={activeSkill === index ? "selected" : ""}
                onClick={() => setActiveSkill(index)}
              >
                <span>0{index + 1}</span>{group.name}<ArrowUpRight size={14} />
              </button>
            ))}
          </div>
          <div className="skill-detail" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div key={activeSkill} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.25 }}>
                <p className="eyebrow">CAPABILITY / 0{activeSkill + 1}</p>
                <h3>{skillGroups[activeSkill].name}</h3>
                <p className="skill-lead">{skillGroups[activeSkill].description}</p>
                <p className="skill-applied"><span>IN PRACTICE —</span> {skillGroups[activeSkill].applied}</p>
                <div className="skill-chips">{skillGroups[activeSkill].items.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="content-section work-section" id="work">
        <div className="section-wrap">
          <Reveal className="section-heading section-heading-row">
            <div><p className="eyebrow">04 / SELECTED WORK</p><h2>Curiosity, made<br /><em>tangible.</em></h2></div>
            <p className="section-aside">A selection of professional and independent work — each with a different problem to solve.</p>
          </Reveal>
          <div className="project-grid">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.05} className={`project-card project-${project.visual}`}>
                <Link href={`/projects/${project.slug}`} className="project-link">
                  <div className={`project-art art-${project.visual}`}>
                    <div className="project-art-head">
                      <span className="project-number">{project.number} / {project.period}</span>
                      <span className="project-short">{project.shortTitle}</span>
                    </div>
                    <ProjectPreview visual={project.visual} />
                  </div>
                  <div className="project-info">
                    <div>
                      <p className="eyebrow">{project.category}</p>
                      <h3>{project.title}</h3>
                      <p>{project.summary}</p>
                    </div>
                    <ArrowUpRight className="project-arrow" size={18} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="statement-section section-wrap">
        <Reveal>
          <p className="eyebrow">A PRINCIPLE I WORK BY</p>
          <h2>Good testing finds defects.<br /><em>Great quality engineering</em><br />helps prevent them.</h2>
        </Reveal>
        <div className="proof-strip">
          {proofPoints.map((item) => (
            <div key={item.metric} className="proof-item">
              <strong>{item.metric}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <footer className="contact-section" id="contact">
        <div className="section-wrap">
          <Reveal className="contact-top">
            <p className="eyebrow">05 / START A CONVERSATION</p>
            <h2>Have a thoughtful<br /><em>problem to solve?</em></h2>
            <p className="contact-note">Open to staff-level QA leadership, test architecture consulting, and select full-stack product collaborations.</p>
            <div className="contact-actions">
              <a className="button-primary" href={`mailto:${profile.email}`}>Send an email <ArrowUpRight size={15} /></a>
              <button type="button" className="button-outline" onClick={handleCopyEmail}>
                {copied ? <><Check size={14} /> Copied {profile.email}</> : <><Copy size={14} /> {profile.email}</>}
              </button>
            </div>
          </Reveal>
          <div className="footer-bottom">
            <div><span className="monogram">SAK</span><p>Saad Ahmed Khan<br /><small>Staff Test Consultant · QA Automation Engineer</small></p></div>
            <div className="footer-links"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a><a href={`mailto:${profile.email}`}><Mail size={15} /> Email</a><a href={profile.cvPath} download><Download size={15} /> CV</a></div>
            <span className="copyright">© {new Date().getFullYear()} SAAD AHMED KHAN</span>
          </div>
        </div>
      </footer>
      {recruiterMode && (
        <div className="recruiter-banner">
          <span>RECRUITER VIEW ACTIVE — EXECUTIVE SUMMARY &amp; METRICS HIGHLIGHTED</span>
          <button onClick={() => setRecruiterMode(false)}>Exit view <X size={13} /></button>
        </div>
      )}
    </main>
  );
}
