import { profile } from "../data.js";
import ExtLink from "./ExtLink.jsx";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container">
        <p className="eyebrow">HELLO, I'M SOURAV PANDERE</p>
        <h1 id="hero-title" className="hero__title">
          Building useful things with code.
        </h1>
        <p className="hero__lead">
          Software developer exploring backend engineering, full-stack development and
          intelligent applications.
        </p>
        <div className="hero__cta">
          <a className="btn btn--solid" href="#projects">View Projects</a>
          <a className="btn" href={profile.resume} download>Download Resume</a>
        </div>
        <div className="hero__meta">
          <span>{profile.location}</span>
          <ExtLink href={profile.github}>GitHub</ExtLink>
          <ExtLink href={profile.linkedin} placeholder="LinkedIn (add URL in data.js)">
            LinkedIn
          </ExtLink>
        </div>
      </div>
    </section>
  );
}
