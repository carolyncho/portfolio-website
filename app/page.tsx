import { ProjectCard } from "@/components/project-card";
import { about, links, projects, site } from "@/content/site";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="wrap nav">
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="main" className="wrap" tabIndex={-1}>
        <section className="hero">
          <h1>{site.name}</h1>
          <p>{site.intro}</p>
        </section>

        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title">Selected work</h2>
          <ul className="grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </ul>
        </section>

        <section id="about" className="about" aria-labelledby="about-title">
          <h2 id="about-title">About</h2>
          <div className="about-text">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl>
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="wrap footer">
        <span>{site.name}</span>
        <a href="#main">Back to top</a>
      </footer>
    </>
  );
}
