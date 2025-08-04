import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import "../App.css"; // Make sure App.css is in `src/`

export default function Portfolio() {
  return (
    
    <div className="portfolio-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <h1 className="navbar-title">Jayadeep Sai</h1>
        <div className="navbar-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <div className="main-content">
        {/* Header Section */}
        <section className="header-section">
          <img src="/myphoto.jpg" alt="Jayadeep Sai" className="profile-image" />
          <p className="title">Full Stack Java Developer | Cloud Enthusiast | ML Explorer</p>
          <p>
            <a href="https://github.com/gsai3939" target="_blank" rel="noopener noreferrer">
              View My GitHub
            </a>
          </p>
          <Button className="mt-2" onClick={() => window.open('/Jayadeep_Sai_Resume.pdf')}>
            Download Resume
          </Button>
        </section>

        {/* About Section */}
        <section id="about" className="content-section">
          <h2>About Me</h2>
          <p>
            Full Stack Java Developer with 3+ years of experience in designing and developing scalable web applications using Spring Boot, React, and Angular. Skilled in deploying cloud-native solutions on AWS and Azure using Docker and Kubernetes.
          </p>
        </section>

        {/* Skills Section */}
        <section id="skills" className="content-section">
          <h2>Technical Skills</h2>
          <ul>
            <li><strong>Languages:</strong> Java, JavaScript, TypeScript, Python</li>
            <li><strong>Frameworks:</strong> Spring Boot, Hibernate, React, Angular, Redux</li>
            <li><strong>Cloud & DevOps:</strong> AWS, Azure, Docker, Kubernetes, Terraform</li>
            <li><strong>Databases:</strong> PostgreSQL, Oracle, MySQL, MongoDB, Redis</li>
            <li><strong>Tools:</strong> GitHub, Jenkins, JIRA, Git</li>
            <li><strong>Testing:</strong> JUnit, Mockito, TestNG</li>
          </ul>
        </section>

        {/* Experience Section */}
        <section id="experience" className="content-section">
          <h2>Professional Experience</h2>
          <Card className="bg-card citizens">
            <CardContent className="card-overlay">
              <h3>Citizens Bank – Full Stack Developer</h3>
              <p>May 2023 – Present</p>
              <ul>
                <li>Migrated legacy apps to AKS using Terraform – reduced infra cost by 20%</li>
                <li>Integrated ML models for real-time fraud detection</li>
                <li>Created Angular dashboards for risk and trade analytics</li>
                <li>Built secure systems with OAuth2, JWT, OpenID</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card zensar">
            <CardContent className="card-overlay">
              <h3>Zensar Technologies – Full Stack Developer</h3>
              <p>Jul 2020 – Aug 2022</p>
              <ul>
                <li>Built and deployed Spring Boot APIs & React apps on AWS</li>
                <li>Containerized services with Docker and Kubernetes</li>
                <li>Implemented JWT-based auth and Redis caching</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Projects Section */}
        <section id="projects" className="content-section">
          <h2>Projects</h2>
          <Card className="bg-card tictactoe">
            <CardContent className="card-overlay">
              <h3>Tic Tac Toe Game</h3>
              <p>A classic two-player game built using React and Vite. Features reusable components and efficient state handling.</p>
              <Button className="mt-2" onClick={() => window.open('https://github.com/gsai3939/Tic-Tac-Toe')}>
                View on GitHub
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Contact Section */}
        <section id="contact" className="content-section">
          <h2>Contact</h2>
          <p>Email: <a href="mailto:saig7739@gmail.com">saig7739@gmail.com</a></p>
          <p>Phone: <a href="tel:+14694436220">+1 (469) 443-6220</a></p>
          <p>LinkedIn: <a href="https://www.linkedin.com/in/sai-g-781bb231a/">Profile</a></p>
        </section>
      </div>
    </div>
  );
}
