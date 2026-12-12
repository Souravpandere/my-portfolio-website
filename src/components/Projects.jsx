import { projects, secondaryProjects } from "../data.js";
import ExtLink from "./ExtLink.jsx";
import Reveal from "./Reveal.jsx";

function Project({ p }) {
  return (
    <Reveal as="article" className="project">
      <span className="project__num" aria-hidden="true">{p.number}</span>
      <div className="project__body">
        <h3 className="project__name">{p.name}</h3>
        <p className="project__desc">{p.description}</p>
        {p.tech.length > 0 && (
          <p className="project__tech">{p.tech.join(" · ")}</p>
        )}
        {p.features.length > 0 && (
          <ul className="project__features">
            {p.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
        )}
        <div className="project__links">
          {p.live && <ExtLink href={p.live}>Live demo</ExtLink>}
          <ExtLink href={p.repo} placeholder="GitHub link — add in data.js">
            GitHub
          </ExtLink>
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const extras = secondaryProjects.filter((p) => p.repo);
  return (
    <section className="section section--tint" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <p className="label">Selected projects</p>
        <h2 id="projects-title" className="h2">Things I've built.</h2>
        <div className="projects">
          {projects.map((p) => <Project key={p.number} p={p} />)}
        </div>
        {extras.length > 0 && (
          <div className="more">
            <p className="label">More</p>
            <ul>
              {extras.map((p) => (
                <li key={p.name}><ExtLink href={p.repo}>{p.name}</ExtLink></li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
