import React, { useState } from "react";
import "./index.css";

export default function App() {
  const [category, setCategory] = useState("all");

  const [hasLinkedIn, setHasLinkedIn] = useState(true);
  const myLinkedInUrl = "https://www.linkedin.com/in/deva-dharshini-s";

  const projects = [
    {
      title: "TaskFlow Project",
      description: "A role-based task management platform built with Spring Boot and Spring Security, featuring secure authentication, user dashboards, and task tracking workflows.",
      tech: ["Spring Boot", "React", "MySQL", "JWT", "Hibernate"],
      type: "software",
      liveUrl: "https://task-frontend-ten-nu.vercel.app/", // Live Vercel Deployment Link
      githubUrl: "https://github.com/devadharshini-fs"
    },
    {
      title: "Player Mini CRUD Project",
      description: "Backend system built using microservices and REST APIs, focused on efficient database operations and reliable data handling.",
      tech: ["Java", "Spring Boot", "React", "MySQL", "JPA"],
      type: "software",
      liveUrl: "https://playerapp-frontend.vercel.app/", // Live Vercel Deployment Link
      githubUrl: "https://github.com/devadharshini-fs"
    },
    {
      title: "IoT Smart Helmet",
      description: "Smart helmet system using IoT sensors to detect alcohol consumption and provide real-time GPS tracking for accident monitoring and safety alerts.",
      tech: ["Arduino", "MQ-3 Alcohol Sensor", "GPS Module (NEO-6M)", "Embedded C", "IoT"],
      type: "hardware",
      liveUrl: null, // Set to null for hardware systems
      githubUrl: "https://github.com/devadharshini-fs"
    },
    {
      title: "Safety Patrolling robot",
      description: "Automated patrolling robot with live camera monitoring for security surveillance, enabling real-time observation of restricted or sensitive environments.",
      tech: ["Arduino", "ESP32-CAM / Camera Module", "Embedded C", "IoT", "Motor Driver (L298N)"],
      type: "hardware",
      liveUrl: null, // Set to null for hardware systems
      githubUrl: "https://github.com/devadharshini-fs"
    }
  ];

  const skills = [
    "Java",
    "Spring Boot",
    "React.js",
    "MySQL",
    "REST APIs",
    "JWT Authentication",
    "Hibernate",
    "Data Structures & Algorithms",
    "Git & GitHub",
    "Postman",
    "Maven"
  ];

  const filtered = category === "all" ? projects : projects.filter(p => p.type === category);

  return (
    <div>
      <header>
        <nav className="max-w-7xl">
          <h1 style={{ fontSize: "1.15rem", fontWeight: "800", color: "#ffffff", margin: 0, letterSpacing: "-0.02em" }}>
            DEVADHARSHINI<span style={{ color: "#34d399" }}>.</span>
          </h1>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
            {hasLinkedIn && <a href={myLinkedInUrl} target="_blank" rel="noreferrer">LinkedIn</a>}
          </div>
        </nav>
      </header>

      <main className="max-w-7xl">
        {/* Dynamic Hero Grid */}
        <section className="hero-container" style={{ borderTop: "none" }}>
          <div className="hero-text">
            <span className="section-label">Electronics & Software Engineer</span>
            <h2>
              Hi, I'm <span className="gradient-word">Devadharshini</span>
            </h2>
            <p className="hero-tagline">
              Passionate Developer Creating Responsive and Scalable Web Applications
            </p>
            <p style={{ color: "#9ca3af", fontSize: "1.1rem", lineHeight: "1.75", margin: 0, maxWidth: "560px" }}>
              B.E. Electronics and Communication Engineering student with a passion for Full Stack Java Development. Skilled in building responsive web applications using Java, Spring Boot, React, and MySQL while continuously expanding knowledge in software development and problem-solving.
            </p>
            <div className="cta-group">
              <a href="#projects" className="btn-emerald">Explore Deployments</a>
              <a href="mailto:devadharshini616@gmail.com" className="btn-outline">Get In Touch</a>
            </div>
          </div>

          <div className="metric-card">
            <span className="section-label">Tech Focus</span>
            <h3 className="big-stat">Full Stack</h3>
            <p style={{ margin: "0.5rem 0 2rem 0", color: "#9ca3af", fontSize: "0.95rem" }}>
              Java • Spring Boot • React • MySQL
            </p>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1.5rem" }}>
              <p style={{ margin: "0.5rem 0", fontSize: "0.9rem", color: "#e5e7eb" }}>
                Building scalable web applications and REST APIs
              </p>
            </div>
          </div>
        </section>

        {/* About Structural Definition */}
        <section id="about">
          <span className="section-label">Engineering Mindset</span>
          <div className="section-title">What I Build</div>
          <p style={{ color: "#9ca3af", fontSize: "1.15rem", lineHeight: "1.8", maxWidth: "850px", margin: 0 }}>
            ECE student with a passion for software development, blending engineering principles with modern web technologies. Building full-stack applications using Java, Spring Boot, React, and MySQL while continuously expanding my technical expertise.
          </p>
        </section>

        {/* Technical Stack Inventory */}
        <section id="skills">
          <span className="section-label">Tech Stack Overview</span>
          <div className="section-title">Core Technologies</div>
          <div className="badge-container">
            {skills.map(skill => (
              <span key={skill} className="tech-badge">{skill}</span>
            ))}
          </div>
        </section>

        {/* Dynamic Project Workspace */}
        <section id="projects">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1.5rem", marginBottom: "3rem" }}>
            <div style={{ flex: "1" }}>
              <span className="section-label">Featured Projects</span>
              <div className="section-title" style={{ margin: 0 }}>Engineering Projects</div>
            </div>
            
            <div className="pill-box">
              <button onClick={() => setCategory("all")} className={`pill-btn ${category === "all" ? "active" : ""}`}>All Projects</button>
              <button onClick={() => setCategory("software")} className={`pill-btn ${category === "software" ? "active" : ""}`}>Java Full Stack</button>
              <button onClick={() => setCategory("hardware")} className={`pill-btn ${category === "hardware" ? "active" : ""}`}>Embedded IoT</button>
            </div>
          </div>

          <div className="grid-cards">
            {filtered.map((project, idx) => (
              <div key={idx} className="pro-card">
                <div>
                  <h4 style={{ margin: "0 0 1rem 0", fontSize: "1.3rem", fontWeight: "700", letterSpacing: "-0.01em" }}>{project.title}</h4>
                  <p style={{ color: "#9ca3af", fontSize: "0.9rem", lineHeight: "1.6", margin: 0, textAlign: "justify" }}>{project.description}</p>
                  <div style={{ marginTop: "1.5rem" }}>
                    {project.tech.map(t => (
                      <span key={t} className="mini-tag">{t}</span>
                    ))}
                  </div>
                </div>
                
                <div style={{ display: "flex", gap: "1.5rem", marginTop: "2rem", fontSize: "0.85rem", fontWeight: "600" }}>
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" style={{ color: "#34d399", textDecoration: "none" }}>
                      Launch System ↗
                    </a>
                  ) : (
                    <span style={{ color: "#4b5563", cursor: "not-allowed" }}>Hardware System</span>
                  )}
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" style={{ color: "#9ca3af", textDecoration: "none" }}>
                    Source Code
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Credentials & Education Grid */}
        <section id="education">
          <span className="section-label">Education</span>
          <div className="section-title">Academic Timeline</div>
          <div className="grid-cards">
            <div className="pro-card">
              <div>
                <span className="mini-tag" style={{ background: "rgba(255,255,255,0.05)", color: "#fff" }}>2023 - 2027</span>
                <h4 style={{ margin: "1rem 0 0.5rem 0", fontSize: "1.25rem" }}>Panimalar Engineering College</h4>
                <p style={{ color: "#6b7280", margin: 0, fontSize: "0.9rem" }}>B.E. Electronics and Communication Engineering</p>
              </div>
              <p style={{ color: "#34d399", fontWeight: "700", margin: "1.5rem 0 0 0", fontFamily: "monospace" }}>Current CGPA: 8.94</p>
            </div>

            <div className="pro-card">
              <div>
                <span className="mini-tag" style={{ background: "rgba(255,255,255,0.05)", color: "#fff" }}>Secondary</span>
                <h4 style={{ margin: "1rem 0 0.5rem 0", fontSize: "1.25rem" }}>KRM Public School</h4>
                <p style={{ color: "#6b7280", margin: 0, fontSize: "0.9rem" }}>Central Board Performance Scores</p>
              </div>
              <p style={{ color: "#ffffff", fontWeight: "600", margin: "1.5rem 0 0 0", fontFamily: "monospace", fontSize: "0.85rem", lineHeight: "1.5" }}>
                Senior Secondary (12th): 88.6% <br />
                Secondary (10th): 90.3%
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" style={{ marginBottom: "3rem" }}>
          <div className="section-title">Let's Connect</div>
          <p style={{ color: "#9ca3af", maxWidth: "500px", marginBottom: "2rem", lineHeight: "1.6" }}>
            Currently targeting upcoming placement seasons and technical core/software internships. Drop an email or connect over professional networks.
          </p>
          <div className="cta-group" style={{ marginTop: 0 }}>
            <a href="mailto:devadharshini616@gmail.com" className="btn-emerald">Email Directly</a>
            <a href="https://github.com/devadharshini-fs" target="_blank" rel="noreferrer" className="btn-outline">GitHub</a>
            {hasLinkedIn && (
              <a href={myLinkedInUrl} target="_blank" rel="noreferrer" className="btn-outline">
                LinkedIn
              </a>
            )}
          </div>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.03)", padding: "3rem 0", textAlign: "center", color: "#4b5563", fontSize: "0.8rem", fontFamily: "monospace" }}>
        © 2026 Devadharshini. All Systems Operational.
      </footer>
    </div>
  );
}