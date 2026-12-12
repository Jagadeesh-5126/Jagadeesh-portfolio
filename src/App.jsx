import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <header className="navbar">
        <div className="navbar-inner">
          <a href="#home" className="logo">
            JT
          </a>

          <nav>
            <ul className="nav-links">
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main>
        <section id="home" className="hero-section">
          <div className="hero-content">

            <div className="hero-text">
              <p className="hero-label">
                COMPUTING STUDENT · SOFTWARE ENGINEER
              </p>

              <h1 className="hero-title">
                Hi, I'm <span>Jagadeesh Tadepalli</span>
              </h1>

              <p className="hero-description">
                I build backend applications and real-time systems using
                Java, Spring Boot, REST APIs, WebSockets and MySQL.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="primary-button">
                  View Projects
                </a>

                <a href="#contact" className="secondary-button">
                  Contact Me
                </a>
              </div>
            </div>

            {/* Profile Photo */}
            <div className="hero-photo">
              <img
                src="/images/jagadeesh-profile.png"
                alt="Jagadeesh Tadepalli"
              />
            </div>

          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <div className="container">

            <div className="section-heading">
              <p className="section-label"> ABOUT</p>
              <h2 className="section-title"></h2>
            </div>

            <div className="about-grid">
              <div className="about-text">
  <p>
    I’m a Computing student at the University of Roehampton, London,
    with a background in Electronics and Communication Engineering and
    a strong interest in software development and backend technologies.
  </p>

  <p>
    I enjoy building practical applications using Java and Spring Boot,
    with experience working with REST APIs, MySQL, JPA/Hibernate, JWT
    authentication, and real-time WebSocket communication.
  </p>

  <p>
    Through projects such as GeoTrack and ChatSphere, I have developed
    hands-on experience in designing backend systems, implementing
    authentication, managing databases, and building real-time features.
  </p>

  <p>
    I’m currently expanding my knowledge through my MSc in Computing
    with Professional Experience Year, while developing my skills in
    software engineering, modern computing technologies, and industry
    practices.
  </p>

  <p className="about-highlight">
    My goal is to continue improving my technical skills through
    real-world projects and professional experience, and build a
    career as a software/backend developer.
  </p>
</div>
            </div>

          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="section">
          <div className="container">

            <div className="section-heading">
              <p className="section-label"> SKILLS</p>
              <h2 className="section-title"></h2>
            </div>

            <div className="skills-grid">

              <div className="skill-card">
                <h3>Languages</h3>

                <ul className="skill-list">
                  <li>Java</li>
                  <li>SQL</li>
                  <li>HTML</li>
                  <li>CSS</li>
                  <li>JavaScript</li>
                </ul>
              </div>

              <div className="skill-card">
                <h3>Backend</h3>

                <ul className="skill-list">
                  <li>Spring Boot</li>
                  <li>REST APIs</li>
                  <li>WebSockets</li>
                  <li>STOMP</li>
                  <li>JPA / Hibernate</li>
                  <li>JWT</li>
                </ul>
              </div>

              <div className="skill-card">
                <h3>Database & Tools</h3>

                <ul className="skill-list">
                  <li>MySQL</li>
                  <li>Git</li>
                  <li>GitHub</li>
                  <li>Postman</li>
                  <li>Eclipse</li>
                  <li>VS Code</li>
                </ul>
              </div>

              <div className="skill-card">
                <h3>Networking</h3>

                <ul className="skill-list">
                  <li>IPv4</li>
                  <li>IP Addressing</li>
                  <li>Cisco Router</li>
                  <li>Cisco Switch</li>
                  <li>SSH</li>
                </ul>
              </div>

            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <div className="container">

            <div className="section-heading">
              <p className="section-label">  PROJECTS</p>
              <h2 className="section-title"></h2>

              <p className="section-description">
                A selection of academic and personal projects focused on
                backend development, real-time communication and networking.
              </p>
            </div>

            <div className="projects-grid">

              {/* GeoTrack */}
              <article className="project-card">
                <p className="project-number">01</p>

                <h3>GeoTrack</h3>

                <p>
                  Real-time location tracking backend built with Java and
                  Spring Boot, with authentication, role-based access and
                  MySQL persistence.
                </p>

                <div className="project-tech">
                  <span>Java</span>
                  <span>Spring Boot</span>
                  <span>MySQL</span>
                  <span>JPA</span>
                  <span>JWT</span>
                </div>

                <a
                  href="https://github.com/Jagadeesh-5126/Geotrack-secure"
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub →
                </a>
              </article>

              {/* ChatSphere */}
              <article className="project-card">
                <p className="project-number">02</p>

                <h3>ChatSphere</h3>

                <p>
                  Real-time chat application using Spring Boot, WebSockets
                  and STOMP for online users and private messaging.
                </p>

                <div className="project-tech">
                  <span>Java</span>
                  <span>Spring Boot</span>
                  <span>WebSocket</span>
                  <span>STOMP</span>
                  <span>MySQL</span>
                </div>

                <a
                  href="https://github.com/Jagadeesh-5126/Chatsphere"
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub →
                </a>
              </article>

              {/* Cisco Networking */}
              <article className="project-card">
                <p className="project-number">03</p>

                <h3>IPv4 Connectivity Troubleshooting</h3>

                <p>
                  Academic networking project focused on IPv4 connectivity,
                  IP addressing, Cisco router and switch configuration and
                  connectivity testing.
                </p>

                <div className="project-tech">
                  <span>IPv4</span>
                  <span>Cisco</span>
                  <span>IP Addressing</span>
                  <span>SSH</span>
                </div>

                <a
  href="/projects/IPv4_Connectivity_Troubleshooting_Project.pptx"
  target="_blank"
  rel="noreferrer"
  className="project-link"
>
  View Project PPT →
</a>
              </article>

            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="section">
          <div className="container">

            <div className="section-heading">
              <p className="section-label"> EDUCATION</p>
              <h2 className="section-title"></h2>
            </div>

            <div className="education-list">

              <div className="education-item">
                <p className="education-year">2026 — Present</p>

                <h3>
                  MSc Computing with Professional Experience Year
                </h3>

                <p>
                  University of Roehampton · London, UK
                </p>
              </div>

              <div className="education-item">
                <p className="education-year">2022 — 2025</p>

                <h3>
                  B.Tech — Electronics & Communication Engineering
                </h3>

                <p>
                  CGPA: 7.81
                </p>
              </div>

              <div className="education-item">
                <p className="education-year">2019 — 2022</p>

                <h3>
                  Diploma — Electronics & Communication Engineering
                </h3>

                <p>
                  CGPA: 7.12
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container">

            <div className="section-heading">
              <p className="section-label"> CONTACT</p>
              <h2 className="section-title"></h2>
            </div>

            <div className="contact-box">

              <p>
                I'm interested in software development opportunities,
                internships and professional experience roles.
              </p>

              <div className="contact-links">

                <a
                  href="mailto:jagadeeshtadepalli6@gmail.com"
                  className="contact-link"
                >
                  Email
                </a>
                <a className="contact-link" href="tel:+44 7344828820">
  📱 Mobile
</a>
                <a
                  href="https://github.com/Jagadeesh-5126"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/jagadeesh-tadepalli-618b79299"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link"
                >
                  LinkedIn
                </a>

              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Jagadeesh Tadepalli</p>
        <p>Built with React</p>
      </footer>

    </div>
  )
}

export default App