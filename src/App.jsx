import { useEffect, useState } from "react";
import heroImage from "./assets/WhatsApp Image 2026-12-04 at 10.05.25 PM.jpeg";

const emailAddress = "tcjoseph910@gmail.com";
const githubUrl = "https://github.com/CASSIC-JOE-II";
const linkedinUrl =
  "https://www.linkedin.com/in/tochukwu-joseph-521543375";
const gmailComposeUrl =
  "https://mail.google.com/mail/?view=cm&fs=1&to=tcjoseph910%40gmail.com&su=Portfolio%20inquiry";

const focusAreas = [
  {
    index: "01 — FOCUS",
    title: "Healthcare affordability",
    description:
      "Exploring household healthcare spending and the financial burden it places on Nigerian households.",
  },
  {
    index: "02 — APPROACH",
    title: "From data to evidence",
    description:
      "Preparing data carefully, applying appropriate methods, and communicating findings in a clear and accessible way.",
  },
  {
    index: "03 — PURPOSE",
    title: "Analysis that informs",
    description:
      "Building practical skills for research and evidence-based decision-making in healthcare and public policy.",
  },
];

const tools = [
  {
    mark: "X",
    className: "excel-mark",
    category: "SPREADSHEETS",
    title: "Microsoft Excel",
    description:
      "For organizing, exploring, and working with data in spreadsheets.",
  },
  {
    mark: "Py",
    className: "python-mark",
    category: "PROGRAMMING",
    title: "Python",
    description:
      "Used for data preparation, analysis, and reproducible analytical workflows.",
  },
  {
    mark: "ST",
    className: "stata-mark",
    category: "STATISTICS",
    title: "Stata",
    description:
      "Used for statistical analysis and exploring household survey data.",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4 10h11m-4-4 4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GmailLink({ children, className = "button", ...props }) {
  return (
    <a
      className={className}
      href={gmailComposeUrl}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
    </a>
  );
}

export default function App() {
  const [copyStatus, setCopyStatus] = useState("");

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("js");
    const heroArt = document.querySelector(".hero-art");
    let pageWasHidden = document.visibilityState === "hidden";
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        pageWasHidden = true;
        return;
      }

      if (!pageWasHidden) return;
      pageWasHidden = false;

      if (!heroArt || !heroArt.classList.contains("is-visible")) return;

      const bounds = heroArt.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;

      heroArt.classList.add("is-zoom-restarting");
      void heroArt.offsetWidth;
      heroArt.classList.remove("is-zoom-restarting");
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.documentElement.classList.remove("js");
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyStatus("Email address copied.");
    } catch (error) {
      console.error("Could not copy the contact email address.", error);
      setCopyStatus("Copy failed. Select the email address shown above.");
    }
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="wrap topbar">
        <a
          className="brand"
          href="#home"
          aria-label="Tochukwu Joseph Ugwu, home"
        >
          <span className="brand-mark" aria-hidden="true">
            TJ
          </span>
          <span>TOCHUKWU JOSEPH UGWU</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#tools">Tools</a>
          <a href="#work">Work</a>
          <a href="#education">Education</a>
          <a className="nav-contact" href="#contact">
            Get in touch
          </a>
        </nav>
      </header>

      <main id="main-content">
        <section
          className="wrap hero"
          id="home"
          aria-labelledby="hero-title"
        >
          <div className="reveal">
            <p className="eyebrow">Healthcare data analyst</p>
            <h1 id="hero-title">
              Making health data <span>clearer.</span>
            </h1>
            <p className="hero-copy">
              I’m Tochukwu Joseph Ugwu, an aspiring healthcare data analyst
              and undergraduate student at the University of Nigeria, Nsukka.
              I use statistics, economics, Excel, Python, and Stata to prepare
              data, test ideas, and communicate useful evidence.
            </p>
            <div className="hero-actions">
              <GmailLink aria-label="Email Tochukwu using Gmail, opens in a new tab">
                Get in touch
                <ArrowIcon />
              </GmailLink>
              <a className="button secondary" href="#work">
                View current project
              </a>
              <a
                className="button secondary github-link"
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub profile
                <ArrowIcon />
              </a>
            </div>
          </div>
          <div
            className="hero-art reveal"
            role="img"
            aria-label="Portrait of Tochukwu Joseph Ugwu"
          >
            <img src={heroImage} alt="" />
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="about-title">
          <div className="wrap">
            <div className="section-heading reveal">
              <div>
                <p className="eyebrow">A little about me</p>
                <h2 id="about-title">
                  Thoughtful analysis.
                  <br />
                  Meaningful outcomes.
                </h2>
              </div>
              <p className="section-intro">
                My foundation combines statistics and economics with practical
                data skills. I’m especially interested in household health,
                spending, and the factors that affect access to care.
              </p>
            </div>
            <div className="about-grid">
              {focusAreas.map((area) => (
                <article className="info-card reveal" key={area.index}>
                  <span className="card-index">{area.index}</span>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="tools" aria-labelledby="tools-title">
          <div className="wrap">
            <div className="section-heading reveal">
              <div>
                <p className="eyebrow">My toolkit</p>
                <h2 id="tools-title">Tools I work with.</h2>
              </div>
              <p className="section-intro">
                I use Excel, Python, and Stata to manage, explore, analyse,
                and communicate data, choosing the appropriate tool for each task.
              </p>
            </div>
            <div className="tool-grid">
              {tools.map((tool) => (
                <article className="tool-card reveal" key={tool.title}>
                  <span
                    className={`tool-mark ${tool.className}`}
                    aria-hidden="true"
                  >
                    {tool.mark}
                  </span>
                  <div>
                    <p className="card-index">{tool.category}</p>
                    <h3>{tool.title}</h3>
                    <p>{tool.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="wrap">
            <div className="section-heading reveal">
              <div>
                <p className="eyebrow">Selected work</p>
                <h2 id="work-title">Independent research project.</h2>
              </div>
              <p className="section-intro">
                Applying statistical methods to an important question:
                how household healthcare spending affects financial welfare
                in Nigeria.
              </p>
            </div>
            <article className="project-card reveal">
              <div>
                <p className="eyebrow">Independent project</p>
                <h3>Household Healthcare Affordability in Nigeria</h3>
                <p className="project-summary">
                  An independent analysis using the Nigeria General Household
                  Survey–Panel, Wave 5 (2023/2024), to examine catastrophic
                  healthcare expenditure at 10% and 25% household expenditure
                  thresholds.
                </p>
                <ul className="project-details">
                  <li>Prepared and organised household-level survey data.</li>
                  <li>Processed healthcare and total consumption expenditure variables.</li>
                  <li>Used total household consumption as a measure of economic status.</li>
                  <li>Documented data preparation and analytical workflows.</li>
                </ul>
                <p className="project-method">
                  Methods: household survey data management, healthcare expenditure
                  analysis, descriptive statistics, and statistical interpretation.
                </p>
              </div>
              <span className="status">In progress</span>
            </article>
          </div>
        </section>

        <section className="section" id="education" aria-labelledby="education-title">
          <div className="wrap">
            <div className="section-heading reveal">
              <div>
                <p className="eyebrow">Education & development</p>
                <h2 id="education-title">Statistics, economics, and practice.</h2>
              </div>
              <p className="section-intro">
                Combining academic study with hands-on project experience
                and continuous development of analytical skills.
              </p>
            </div>
            <div className="education-grid">
              <article className="education-card reveal">
                <p className="card-index">2024/2025 — PRESENT</p>
                <h3>University of Nigeria, Nsukka</h3>
                <p className="education-programme">
                  Undergraduate studies in Statistics and Economics
                </p>
                <p>
                  Building a foundation in statistics, economics, calculus,
                  linear algebra, differential equations, and quantitative methods.
                </p>
                <div className="education-meta">
                  <span>CGPA: 4.0</span>
                  <span>Expected graduation: 2028</span>
                </div>
              </article>
              <article className="education-card reveal">
                <p className="card-index">ADDITIONAL INFORMATION</p>
                <h3>Beyond analytics</h3>
                <p>
                  Interested in music production, visual communication,
                  and technology. My graphic design experience helps me present
                  information clearly and create accessible, engaging visualisations.
                </p>
                <p><strong>Languages:</strong> English</p>
              </article>
            </div>
          </div>
        </section>

        <section
          className="wrap contact-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="reveal">
            <p className="eyebrow">Let’s connect</p>
            <h2 id="contact-title">Have a role or opportunity in mind?</h2>
            <p className="contact-note">
              Email me at <a href={`mailto:${emailAddress}`}>{emailAddress}</a>.
              {" "}Connect on{" "}
              <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>.
            </p>
          </div>
          <div className="contact-actions reveal">
            <GmailLink>
              Compose in Gmail
              <ArrowIcon />
            </GmailLink>
            <button
              className="button secondary copy-button"
              type="button"
              onClick={copyEmail}
            >
              Copy email
            </button>
            <span className="copy-status" aria-live="polite">
              {copyStatus}
            </span>
          </div>
        </section>
      </main>

      <footer className="footer reveal">
        <div className="wrap footer-meta">
          <span>© Tochukwu Joseph Ugwu</span>
          <div className="footer-links">
            <a href={`mailto:${emailAddress}`}>Email</a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="footer-wordmark" role="img" aria-label="Portfolio">
          <svg viewBox="0 0 1200 190" aria-hidden="true">
            <defs>
              <clipPath id="portfolio-letters" clipPathUnits="userSpaceOnUse">
                <text x="600" y="150" textAnchor="middle" textLength="1140" lengthAdjust="spacingAndGlyphs">
                  PORTFOLIO
                </text>
              </clipPath>
              <linearGradient id="portfolio-water" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#78a98a" />
                <stop offset="24%" stopColor="#5b8665" />
                <stop offset="62%" stopColor="#2f684d" />
                <stop offset="100%" stopColor="#214e39" />
              </linearGradient>
            </defs>

            <text className="portfolio-letter-base" x="600" y="150" textAnchor="middle" textLength="1140" lengthAdjust="spacingAndGlyphs">
              PORTFOLIO
            </text>

            <g className="portfolio-water-rise">
              <rect x="0" y="0" width="1200" height="190" fill="#fff" opacity="0" />
              <g clipPath="url(#portfolio-letters)">
                <path
                  className="portfolio-wave"
                  d="M-600 84 C-525 68 -375 68 -300 84 C-225 100 -75 100 0 84 C75 68 225 68 300 84 C375 100 525 100 600 84 C675 68 825 68 900 84 C975 100 1125 100 1200 84 C1275 68 1425 68 1500 84 C1575 100 1725 100 1800 84 L1800 190 L-600 190 Z"
                />
              </g>
            </g>

            <text className="portfolio-outline" x="600" y="150" textAnchor="middle" textLength="1140" lengthAdjust="spacingAndGlyphs">
              PORTFOLIO
            </text>
          </svg>
        </div>
      </footer>
    </>
  );
}
