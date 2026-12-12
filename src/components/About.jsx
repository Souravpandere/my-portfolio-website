import Reveal from "./Reveal.jsx";

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <Reveal className="container grid">
        <div>
          <p className="label">About</p>
          <h2 id="about-title" className="h2">A little about me.</h2>
        </div>
        <div className="prose">
          <p>
            I'm a Computer Science Engineering graduate from Hindustan Institute of Technology
            and Science.
          </p>
          <p>
            My interests include Python development, backend systems, database architecture and
            Generative AI.
          </p>
          <p>
            I enjoy turning ideas into working applications, understanding how systems work
            behind the scenes and learning through practical projects.
          </p>
          <p>I believe good software should be useful, maintainable and thoughtfully designed.</p>
          <dl className="edu">
            <dt>B.Tech — Computer Science and Engineering</dt>
            <dd>Hindustan Institute of Technology and Science</dd>
            <dd>Graduation: 2026 · CGPA: 8.22</dd>
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
