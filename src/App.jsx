import { useEffect, useState } from "react";

const emailAddress = "tcjoseph910@gmail.com";
const githubUrl = "https://github.com/CASSIC-JOE-II";
const gmailComposeUrl =
  "https://mail.google.com/mail/?view=cm&fs=1&to=tcjoseph910%40gmail.com&su=Portfolio%20inquiry";

const focusAreas = [
  {
    index: "01 — FOCUS",
    title: "Healthcare data",
    description:
      "Exploring health information with care, curiosity, and attention to what the data can tell us.",
  },
  {
    index: "02 — APPROACH",
    title: "Clarity over complexity",
    description:
      "Making findings easier to understand so useful information can reach the people who need it.",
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
      "A programming tool in my toolkit for working with data and analysis.",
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
              I’m Tochukwu Joseph Ugwu, a Healthcare Data Analyst interested in
              turning complex health information into clear, useful insights.
              I’m currently developing an independent project and look forward
              to sharing more soon.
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
            aria-label="Decorative TJ monogram illustration"
          >
            <div className="monogram" aria-hidden="true">
              TJ
            </div>
            <div className="art-label" aria-hidden="true">
              <span>Insight through data</span>
              <span>01 / 01</span>
            </div>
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
                My focus is healthcare data and the role clear analysis can
                play in understanding information and supporting better
                decisions.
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
                I use Excel and Python in my healthcare data analysis work,
                choosing the right tool for the task at hand.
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
                <h2 id="work-title">Currently in progress.</h2>
              </div>
              <p className="section-intro">
                I’m building my first independent project. I’ll share the
                details here as the work develops.
              </p>
            </div>
            <article className="project-card reveal">
              <div>
                <p className="eyebrow">Independent project</p>
                <h3>Healthcare data project</h3>
                <p>
                  An individual project currently in development. More
                  information, including the project question and approach,
                  will be added when ready.
                </p>
              </div>
              <span className="status">In progress</span>
            </article>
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

      <footer className="wrap footer reveal">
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
        </div>
      </footer>
    </>
  );
}
