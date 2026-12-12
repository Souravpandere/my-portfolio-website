import { skills } from "../data.js";
import Reveal from "./Reveal.jsx";

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <Reveal className="container">
        <p className="label">Skills</p>
        <h2 id="skills-title" className="h2">Tools I work with.</h2>
        <dl className="skills">
          {skills.map((s) => (
            <div className="skills__row" key={s.group}>
              <dt>{s.group}</dt>
              <dd>{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
