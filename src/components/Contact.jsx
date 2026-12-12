import { profile } from "../data.js";
import ExtLink from "./ExtLink.jsx";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <Reveal className="container">
        <p className="label">Contact</p>
        <h2 id="contact-title" className="h2 h2--xl">Have something interesting in mind?</h2>
        <p className="contact__lead">
          I'm always interested in connecting, collaborating and exploring opportunities to build
          meaningful software.
        </p>
        <ul className="contact__links">
          <li>
            <ExtLink
              href={profile.email ? `mailto:${profile.email}` : ""}
              placeholder="Email — add in data.js"
            >
              {profile.email || "Email"}
            </ExtLink>
          </li>
          <li>
            <ExtLink href={profile.linkedin} placeholder="LinkedIn — add URL in data.js">
              LinkedIn
            </ExtLink>
          </li>
          <li><ExtLink href={profile.github}>GitHub</ExtLink></li>
          <li>
            <a className="ext" href={profile.resume} download>
              <span>Download Resume</span>
              <span className="ext__arrow" aria-hidden="true">↓</span>
            </a>
          </li>
        </ul>
      </Reveal>
    </section>
  );
}
