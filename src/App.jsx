import { useEffect, useRef, useState } from "react";
import {
  certifications,
  experiences,
  navigation,
  profile,
  projects,
  skillGroups,
} from "./data.js";
import ParticleBackground from "./ParticleBackground.jsx";
import heroImage from "../Assets/images/hero-developer.png";
import aboutImage from "../Assets/images/about-workspace.jpg";
import campusImage from "../Assets/images/educat/campus.jpg";

const typedPhrases = [
  "Frontend Development",
  "Backend Development",
  "Web Designing",
  "Android Development",
  "Full Stack Web Development",
];

function placeholderUrl(kind, name) {
  const params = new URLSearchParams({ kind, name });
  return `./resource-placeholder.html?${params.toString()}`;
}

function AutoScrollCarousel({ children, label, trackClassName }) {
  const trackRef = useRef(null);
  const direction = useRef(1);
  const [isVisible, setIsVisible] = useState(false);
  const pointerPaused = useRef(false);
  const focusPaused = useRef(false);
  const touchPaused = useRef(false);
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (
      !track ||
      !isVisible ||
      prefersReducedMotion
    ) {
      return;
    }

    const originalScrollBehavior = track.style.scrollBehavior;
    track.style.scrollBehavior = "auto";
    track.classList.add("auto-scrolling");

    let frameId;
    let previousFrameTime;
    const scroll = (time) => {
      if (
        previousFrameTime !== undefined &&
        !document.hidden &&
        !pointerPaused.current &&
        !focusPaused.current &&
        !touchPaused.current
      ) {
        const maxScroll = track.scrollWidth - track.clientWidth;
        if (maxScroll > 1) {
          const elapsed = Math.min(time - previousFrameTime, 50);
          const nextScroll = track.scrollLeft + direction.current * elapsed * 0.045;

          if (nextScroll >= maxScroll) {
            track.scrollLeft = maxScroll;
            direction.current = -1;
          } else if (nextScroll <= 0) {
            track.scrollLeft = 0;
            direction.current = 1;
          } else {
            track.scrollLeft = nextScroll;
          }
        }
      }

      previousFrameTime = time;
      frameId = window.requestAnimationFrame(scroll);
    };

    frameId = window.requestAnimationFrame(scroll);
    return () => {
      window.cancelAnimationFrame(frameId);
      track.style.scrollBehavior = originalScrollBehavior;
      track.classList.remove("auto-scrolling");
    };
  }, [isVisible, prefersReducedMotion]);

  return (
    <div className="auto-carousel">
      <div
        ref={trackRef}
        className={trackClassName}
        role="region"
        aria-label={label}
        tabIndex={0}
        onPointerEnter={() => {
          pointerPaused.current = true;
        }}
        onPointerLeave={() => {
          pointerPaused.current = false;
        }}
        onFocusCapture={() => {
          focusPaused.current = true;
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            focusPaused.current = false;
          }
        }}
        onTouchStart={() => {
          touchPaused.current = true;
        }}
        onTouchEnd={() => {
          touchPaused.current = false;
        }}
      >
        {children}
      </div>
    </div>
  );
}

function SocialLinks({ className = "" }) {
  return (
    <div className={`share-links ${className}`}>
      <a href={profile.github} aria-label="GitHub profile" target="_blank" rel="noreferrer">
        <i className="fab fa-github" aria-hidden="true" />
      </a>
      <a href={profile.linkedin} aria-label="LinkedIn profile" target="_blank" rel="noreferrer">
        <i className="fab fa-linkedin" aria-hidden="true" />
      </a>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <a href="#home" className="logo">
        <i className="fas fa-code" aria-hidden="true" /> {profile.name}
      </a>
      <button
        id="menu"
        className={`menu-toggle fas ${menuOpen ? "fa-times" : "fa-bars"}`}
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      />
      <nav
        id="primary-navigation"
        className={`navbar ${menuOpen ? "nav-toggle" : ""}`}
        aria-label="Main navigation"
      >
        <ul>
          {navigation.map(([label, id]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function SectionTitle({ icon, children, highlight }) {
  return (
    <h2 className="heading scroll-reveal">
      {icon && <i className={icon} aria-hidden="true" />} {children}{" "}
      {highlight && <span>{highlight}</span>}
    </h2>
  );
}

function Hero() {
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedText(typedPhrases[0]);
      return;
    }

    let phraseIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;
    let timeoutId;

    const typeNextCharacter = () => {
      const phrase = typedPhrases[phraseIndex];
      characterIndex += isDeleting ? -1 : 1;
      setTypedText(phrase.slice(0, characterIndex));

      let delay = isDeleting ? 30 : 60;
      if (!isDeleting && characterIndex === phrase.length) {
        isDeleting = true;
        delay = 500;
      } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % typedPhrases.length;
        delay = 60;
      }

      timeoutId = window.setTimeout(typeNextCharacter, delay);
    };

    timeoutId = window.setTimeout(typeNextCharacter, 60);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <section className="home" id="home">
      <ParticleBackground />
      <div className="content">
        <h1>
          Hi, I&apos;m
          <br />
          {profile.name}
        </h1>
        <p>
          Software professional into{" "}
          <span className="typing-text">{typedText}</span>
        </p>
        <a href="#about" className="btn">
          About Me <i className="fas fa-arrow-circle-down" aria-hidden="true" />
        </a>
        <SocialLinks className="hero-socials" />
      </div>
      <div className="image">
        <img src={heroImage} alt="Developer working at a laptop" fetchPriority="high" />
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <SectionTitle icon="fas fa-user">About</SectionTitle>
      <div className="row scroll-reveal">
        <div className="image">
          <img
            src={aboutImage}
            alt="Workspace with a laptop and development tools"
            loading="lazy"
          />
        </div>
        <div className="content">
          <h3>I&apos;m {profile.name}</h3>
          <span className="tag">Software Developer </span>
          <p>
            Computer Science graduate and software professional with full-stack
            training in ASP.NET Core and React. At Cognizant, I have hands-on UI
            and functional testing experience on a medical healthcare
            application. I also build React, Node.js, and AI-integrated web and
            mobile applications.
          </p>
          <div className="box-container contact-details">
            <div className="box">
              <p>
                <span>Phone:</span> <a href={profile.phoneLink}>{profile.phone}</a>
              </p>
              <p>
                <span>Location:</span> {profile.location}
              </p>
            </div>
            <div className="box">
              <p>
                <span>Email:</span> <a href={profile.emailLink}>{profile.email}</a>
              </p>
              <p>
                <span>Focus:</span> Full-Stack Development &amp; Testing
              </p>
            </div>
          </div>
          <div className="resumebtn">
            <a
              href={profile.contactEmailLink}
              className="btn"
              target="_blank"
              rel="noreferrer"
            >
              Contact Me <i className="fas fa-chevron-right" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills" id="skills">
      <SectionTitle>
        Technical <span>Skills</span>
      </SectionTitle>
      <div className="container">
        <AutoScrollCarousel
          trackClassName="row skill-track"
          label="Scrollable skill groups"
        >
          {skillGroups.map((group) => (
            <article className="skill-group scroll-reveal" key={group.title}>
              <img src={group.image} alt={group.alt} loading="lazy" decoding="async" />
              <div className="skill-group-content">
                <h3>{group.title}</h3>
                <ul className="skill-tags">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </AutoScrollCarousel>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="certifications" id="certifications">
      <SectionTitle icon="fas fa-award">Certifications</SectionTitle>
      <div className="box-container">
        {certifications.map((certification) => (
          <a
            className="box certificate-link scroll-reveal"
            href={
              certification.fileUrl ||
              placeholderUrl("Certificate", certification.name)
            }
            key={certification.name}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${certification.name} certificate`}
          >
            <i className={certification.icon} aria-hidden="true" />
            <div className="certification-info">
              <span>{certification.name}</span>
              <span className="certificate-action">View certificate</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="education" id="education">
      <SectionTitle icon="fas fa-graduation-cap">
        My <span>Education</span>
      </SectionTitle>
      <div className="box-container">
        <article className="box scroll-reveal">
          <div className="image">
            <img src={campusImage} alt="Illustrative university campus" loading="lazy" />
          </div>
          <div className="content">
            <h3>B.E. in Computer Science and Engineering</h3>
            <p>Akshaya College of Engineering and Technology</p>
            <h4>2021-2025</h4>
          </div>
        </article>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="work" id="work">
      <SectionTitle icon="fas fa-laptop-code">
      My <span>Projects</span>
      </SectionTitle>
      <AutoScrollCarousel
        trackClassName="box-container project-track"
        label="Scrollable project cards"
      >
        {projects.map((project) => (
          <article className="box scroll-reveal" key={project.title}>
            <img src={project.image} alt={project.alt} loading="lazy" />
            <div className="content">
              <div className="tag">
                <h3>{project.title}</h3>
              </div>
              <div className="desc">
                <p>{project.description}</p>
                <div className="project-stack" aria-label="Technologies used">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <div className="btns">
                  <a
                    className="btn"
                    href={
                      project.projectUrl ||
                      placeholderUrl("Project link", project.title)
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    Project
                  </a>
                  <a
                    className="btn"
                    href={
                      project.codeUrl ||
                      placeholderUrl("Source code", project.title)
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    Code
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </AutoScrollCarousel>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience" id="experience">
      <SectionTitle icon="fas fa-briefcase">
        Work <span>Experience</span>
      </SectionTitle>
      <div className="timeline">
        {experiences.map((job) => (
          <article
            className="container left scroll-reveal"
            key={`${job.role}-${job.company}-${job.period}`}
          >
            <div className="content">
              <div className="tag">
                <h3>{job.role}</h3>
              </div>
              <div className="desc">
                <p>
                  <strong>{job.company}</strong> | {job.location}
                </p>
                <p>
                  <strong>{job.period}</strong>
                </p>
                <ul>
                  {job.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {job.fileUrl && (
                  <a href={job.fileUrl} target="_blank" rel="noreferrer">
                    View supporting file
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="box-container">
        <div className="box">
          <h3>{profile.name}</h3>
          <p>
            Computer Science graduate and software professional working across
            full-stack development, application testing, and AI-integrated
            projects.
          </p>
        </div>
        <div className="box">
          <h3>Quick links</h3>
          {navigation.map(([label, id]) => (
            <a href={`#${id}`} key={id}>
              <i className="fas fa-chevron-circle-right" aria-hidden="true" /> {label}
            </a>
          ))}
        </div>
        <div className="box">
          <h3>Contact</h3>
          <p>
            <i className="fas fa-phone" aria-hidden="true" />
            <a href={profile.phoneLink}>{profile.phone}</a>
          </p>
          <p>
            <i className="fab fa-whatsapp" aria-hidden="true" />
            <a href={profile.whatsappLink} target="_blank" rel="noreferrer">
              Message me on WhatsApp
            </a>
          </p>
          <p>
            <i className="fas fa-envelope" aria-hidden="true" />
            <a href={profile.emailLink}>{profile.email}</a>
          </p>
          <p>
            <i className="fas fa-map-marker-alt" aria-hidden="true" />
            {profile.location}
          </p>
          <SocialLinks />
        </div>
      </div>
      <p className="credit">
        Designed &amp; developed by{" "}
        <a href={profile.github} target="_blank" rel="noreferrer">
          {profile.name}
        </a>
      </p>
    </footer>
  );
}

export default function App() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const updateScroll = () => setShowTop(window.scrollY > 60);
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -24px 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Certifications />
        <Education />
        <Projects />
        <Experience />
      </main>
      <Footer />
      <a
        href="#home"
        id="scroll-top"
        className={showTop ? "active" : ""}
        aria-label="Back to top"
      >
        <i className="fas fa-angle-up" aria-hidden="true" />
      </a>
    </>
  );
}
