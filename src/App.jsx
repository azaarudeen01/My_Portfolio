import { useCallback, useEffect, useRef, useState } from "react";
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

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listener = (event) => setReduced(event.matches);
    media.addEventListener?.("change", listener);
    return () => media.removeEventListener?.("change", listener);
  }, []);

  return reduced;
}

function useSpotlightTilt(maxTilt = 6) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const handlePointerMove = useCallback(
    (event) => {
      if (reducedMotion || event.pointerType === "touch") {
        return;
      }
      const el = ref.current;
      if (!el) {
        return;
      }
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;
      const rotateY = (px - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - py) * maxTilt * 2;

      el.style.setProperty("--spot-x", `${x}px`);
      el.style.setProperty("--spot-y", `${y}px`);
      el.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
      el.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
      el.classList.add("is-tilting");
    },
    [maxTilt, reducedMotion],
  );

  const handlePointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) {
      return;
    }
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
    el.classList.remove("is-tilting");
  }, []);

  return {
    ref,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
  };
}

function TiltCard({
  as: Tag = "article",
  className = "",
  maxTilt = 6,
  style,
  children,
  ...rest
}) {
  const tilt = useSpotlightTilt(maxTilt);
  return (
    <Tag
      ref={tilt.ref}
      className={`tilt-card ${className}`}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      style={style}
      {...rest}
    >
      {children}
      <span className="card-spotlight" aria-hidden="true" />
    </Tag>
  );
}

function AutoScrollCarousel({ children, label, trackClassName, stepSize = 360 }) {
  const trackRef = useRef(null);
  const direction = useRef(1);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const pointerPaused = useRef(false);
  const focusPaused = useRef(false);
  const touchPaused = useRef(false);
  const reducedMotion = usePrefersReducedMotion();

  const syncPaused = () => {
    setIsPaused(
      pointerPaused.current || focusPaused.current || touchPaused.current,
    );
  };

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
    if (!track || !isVisible || reducedMotion) {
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
  }, [isVisible, reducedMotion]);

  const scrollByStep = (delta) => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    direction.current = delta > 0 ? 1 : -1;
    track.scrollBy({
      left: delta * stepSize,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div
      className={`auto-carousel ${isPaused ? "is-paused" : ""}`}
      onPointerEnter={() => {
        pointerPaused.current = true;
        syncPaused();
      }}
      onPointerLeave={() => {
        pointerPaused.current = false;
        syncPaused();
      }}
    >
      <button
        type="button"
        className="carousel-arrow carousel-arrow-prev"
        aria-label={`Scroll ${label.toLowerCase()} left`}
        onClick={() => scrollByStep(-1)}
      >
        <i className="fas fa-chevron-left" aria-hidden="true" />
      </button>
      <div
        ref={trackRef}
        className={trackClassName}
        role="region"
        aria-label={label}
        tabIndex={0}
        onFocusCapture={() => {
          focusPaused.current = true;
          syncPaused();
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            focusPaused.current = false;
            syncPaused();
          }
        }}
        onTouchStart={() => {
          touchPaused.current = true;
          syncPaused();
        }}
        onTouchEnd={() => {
          touchPaused.current = false;
          syncPaused();
        }}
      >
        {children}
      </div>
      <button
        type="button"
        className="carousel-arrow carousel-arrow-next"
        aria-label={`Scroll ${label.toLowerCase()} right`}
        onClick={() => scrollByStep(1)}
      >
        <i className="fas fa-chevron-right" aria-hidden="true" />
      </button>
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

function Header({ activeSection, scrolled, scrollProgress }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
      <header className={scrolled ? "is-scrolled" : ""}>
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
            {navigation.map(([label, id], index) => (
              <li key={id} style={{ "--nav-i": index }}>
                <a
                  href={`#${id}`}
                  className={activeSection === id ? "active" : ""}
                  aria-current={activeSection === id ? "true" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <div
        className={`nav-backdrop ${menuOpen ? "is-visible" : ""}`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />
    </>
  );
}

function SectionTitle({ icon, children, highlight }) {
  return (
    <h2 className="heading scroll-reveal reveal-up">
      {icon && <i className={icon} aria-hidden="true" />} {children}{" "}
      {highlight && <span>{highlight}</span>}
    </h2>
  );
}

function Hero() {
  const [typedText, setTypedText] = useState("");
  const heroRef = useRef(null);
  const imageWrapRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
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

      let delay = isDeleting ? 28 : 58;
      if (!isDeleting && characterIndex === phrase.length) {
        isDeleting = true;
        delay = 1100;
      } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % typedPhrases.length;
        delay = 160;
      }

      timeoutId = window.setTimeout(typeNextCharacter, delay);
    };

    timeoutId = window.setTimeout(typeNextCharacter, 420);
    return () => window.clearTimeout(timeoutId);
  }, [reducedMotion]);

  const handlePointerMove = (event) => {
    if (reducedMotion || event.pointerType === "touch") {
      return;
    }
    const hero = heroRef.current;
    const wrap = imageWrapRef.current;
    if (!hero || !wrap) {
      return;
    }
    const rect = hero.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    wrap.style.setProperty("--px", `${(nx * 24).toFixed(1)}px`);
    wrap.style.setProperty("--py", `${(ny * 18).toFixed(1)}px`);
  };

  const handlePointerLeave = () => {
    const wrap = imageWrapRef.current;
    if (!wrap) {
      return;
    }
    wrap.style.setProperty("--px", "0px");
    wrap.style.setProperty("--py", "0px");
  };

  return (
    <section
      className="home"
      id="home"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hero-ambient" aria-hidden="true">
        <span className="hero-orb hero-orb-1" />
        <span className="hero-orb hero-orb-2" />
      </div>
      <ParticleBackground />
      <div className="content">
        <h1 className="hero-enter hero-enter-1">
          Hi, I&apos;m
          <br />
          <span className="hero-name-gradient">{profile.name}</span>
        </h1>
        <p className="hero-enter hero-enter-2">
          Software professional into{" "}
          <span className="typing-text">{typedText}</span>
        </p>
        <div className="hero-enter hero-enter-3">
          <a href="#about" className="btn btn-shine">
            About Me <i className="fas fa-arrow-circle-down" aria-hidden="true" />
          </a>
        </div>
        <div className="hero-enter hero-enter-4">
          <SocialLinks className="hero-socials" />
        </div>
      </div>
      <div className="image hero-enter hero-enter-5">
        <div className="hero-image-parallax" ref={imageWrapRef}>
          <div className="hero-image-float">
            <img
              src={heroImage}
              alt="Developer working at a laptop"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <div className="section-bg section-bg-dots" aria-hidden="true" />
      <SectionTitle icon="fas fa-user">About</SectionTitle>
      <div className="row">
        <div className="image scroll-reveal reveal-left">
          <div className="about-image-frame">
            <img
              src={aboutImage}
              alt="Workspace with a laptop and development tools"
              loading="lazy"
            />
          </div>
        </div>
        <div
          className="content scroll-reveal reveal-right"
          style={{ "--reveal-delay": "120ms" }}
        >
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
              className="btn btn-shine"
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
      <div className="section-bg section-bg-aurora" aria-hidden="true">
        <span className="aurora-orb aurora-orb-1" />
        <span className="aurora-orb aurora-orb-2" />
      </div>
      <SectionTitle>
        Technical <span>Skills</span>
      </SectionTitle>
      <div className="container">
        <AutoScrollCarousel
          trackClassName="row skill-track"
          label="Scrollable skill groups"
          stepSize={360}
        >
          {skillGroups.map((group, index) => (
            <TiltCard
              as="article"
              className="skill-group scroll-reveal reveal-scale"
              maxTilt={5}
              key={group.title}
              style={{ "--reveal-delay": `${index * 80}ms` }}
            >
              <div className="skill-image-wrap">
                <img
                  src={group.image}
                  alt={group.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="skill-group-content">
                <h3>{group.title}</h3>
                <ul className="skill-tags">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          ))}
        </AutoScrollCarousel>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="certifications" id="certifications">
      <div className="section-bg section-bg-grid" aria-hidden="true" />
      <SectionTitle icon="fas fa-award">Certifications</SectionTitle>
      <AutoScrollCarousel
        trackClassName="box-container cert-track"
        label="Scrollable certifications"
        stepSize={360}
      >
        {certifications.map((certification, index) => (
          <TiltCard
            as="a"
            className="box certificate-link scroll-reveal reveal-up"
            maxTilt={6}
            style={{ "--reveal-delay": `${index * 90}ms` }}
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
              <span className="certificate-action">
                View certificate{" "}
                <i className="fas fa-arrow-right cert-arrow" aria-hidden="true" />
              </span>
            </div>
          </TiltCard>
        ))}
      </AutoScrollCarousel>
    </section>
  );
}

function Education() {
  return (
    <section className="education" id="education">
      <div className="section-bg section-bg-rings" aria-hidden="true">
        <span className="edu-ring edu-ring-1" />
        <span className="edu-ring edu-ring-2" />
      </div>
      <SectionTitle icon="fas fa-graduation-cap">
        My <span>Education</span>
      </SectionTitle>
      <div className="box-container">
        <TiltCard
          as="article"
          className="box scroll-reveal reveal-scale"
          maxTilt={4}
        >
          <div className="image">
            <img
              src={campusImage}
              alt="Illustrative university campus"
              loading="lazy"
            />
          </div>
          <div className="content">
            <h3>B.E. in Computer Science and Engineering</h3>
            <p>Akshaya College of Engineering and Technology</p>
            <h4>2021-2025</h4>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}

function Projects() {
  const workRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const handleWorkPointerMove = (event) => {
    if (reducedMotion || event.pointerType === "touch") {
      return;
    }
    const el = workRef.current;
    if (!el) {
      return;
    }
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--work-mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--work-my", `${event.clientY - rect.top}px`);
    el.classList.add("has-aura");
  };

  const handleWorkPointerLeave = () => {
    workRef.current?.classList.remove("has-aura");
  };

  return (
    <section
      className="work"
      id="work"
      ref={workRef}
      onPointerMove={handleWorkPointerMove}
      onPointerLeave={handleWorkPointerLeave}
    >
      <div className="section-bg section-bg-stars" aria-hidden="true">
        <span className="stars-layer stars-layer-1" />
        <span className="stars-layer stars-layer-2" />
        <span className="work-cursor-aura" />
      </div>
      <SectionTitle icon="fas fa-laptop-code">
        My <span>Projects</span>
      </SectionTitle>
      <AutoScrollCarousel
        trackClassName="box-container project-track"
        label="Scrollable project cards"
        stepSize={435}
      >
        {projects.map((project, index) => (
          <TiltCard
            as="article"
            className="box scroll-reveal reveal-up"
            maxTilt={4}
            key={project.title}
            style={{ "--reveal-delay": `${index * 90}ms` }}
          >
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
                    className="btn btn-shine"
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
                    className="btn btn-shine"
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
          </TiltCard>
        ))}
      </AutoScrollCarousel>
    </section>
  );
}

function Experience() {
  const timelineRef = useRef(null);
  const [lineProgress, setLineProgress] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) {
      return;
    }
    if (reducedMotion) {
      setLineProgress(1);
      return;
    }

    const updateTimeline = () => {
      const rect = timeline.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const start = viewportHeight * 0.85;
      const total = rect.height + viewportHeight * 0.35;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / total));
      setLineProgress(progress);
    };

    updateTimeline();
    window.addEventListener("scroll", updateTimeline, { passive: true });
    window.addEventListener("resize", updateTimeline, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateTimeline);
      window.removeEventListener("resize", updateTimeline);
    };
  }, [reducedMotion]);

  return (
    <section className="experience" id="experience">
      <div className="section-bg section-bg-mesh" aria-hidden="true">
        <span className="mesh-blob mesh-blob-1" />
        <span className="mesh-blob mesh-blob-2" />
      </div>
      <SectionTitle icon="fas fa-briefcase">
        Work <span>Experience</span>
      </SectionTitle>
      <div
        className="timeline"
        ref={timelineRef}
        style={{ "--timeline-progress": lineProgress }}
      >
        <span className="timeline-progress-line" aria-hidden="true" />
        {experiences.map((job, index) => {
          const side = index % 2 === 0 ? "left" : "right";
          return (
            <article
              className={`container ${side} scroll-reveal reveal-${side}`}
              key={`${job.role}-${job.company}-${job.period}`}
              style={{ "--reveal-delay": `${index * 110}ms` }}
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
                  {job.responsibilities.length > 0 && (
                    <ul>
                      {job.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {job.fileUrl && (
                    <a href={job.fileUrl} target="_blank" rel="noreferrer">
                      View supporting file
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="box-container">
        <div className="box scroll-reveal reveal-up">
          <h3>{profile.name}</h3>
          <p>
            Computer Science graduate and software professional working across
            full-stack development, application testing, and AI-integrated
            projects.
          </p>
        </div>
        <div
          className="box scroll-reveal reveal-up"
          style={{ "--reveal-delay": "90ms" }}
        >
          <h3>Quick links</h3>
          {navigation.map(([label, id]) => (
            <a href={`#${id}`} key={id}>
              <i className="fas fa-chevron-circle-right" aria-hidden="true" /> {label}
            </a>
          ))}
        </div>
        <div
          className="box scroll-reveal reveal-up"
          style={{ "--reveal-delay": "180ms" }}
        >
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

function ScrollTopButton({ show, progress }) {
  const radius = 23;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <a
      href="#home"
      id="scroll-top"
      className={show ? "active" : ""}
      aria-label="Back to top"
    >
      <svg className="scroll-top-ring" viewBox="0 0 54 54" aria-hidden="true">
        <circle className="scroll-top-track" cx="27" cy="27" r={radius} />
        <circle
          className="scroll-top-progress"
          cx="27"
          cy="27"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <i className="fas fa-angle-up" aria-hidden="true" />
    </a>
  );
}

export default function App() {
  const [showTop, setShowTop] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      setShowTop(y > 260);
      setScrolled(y > 24);
      setScrollProgress(progress);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const sections = navigation
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length || !("IntersectionObserver" in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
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
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header
        activeSection={activeSection}
        scrolled={scrolled}
        scrollProgress={scrollProgress}
      />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
      </main>
      <Footer />
      <ScrollTopButton show={showTop} progress={scrollProgress} />
    </>
  );
}
