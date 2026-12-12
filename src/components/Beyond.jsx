import { beyond } from "../data.js";
import Reveal from "./Reveal.jsx";

export default function Beyond() {
  return (
    <section className="section section--tint" aria-labelledby="beyond-title">
      <Reveal className="container">
        <p className="label">Beyond coding</p>
        <h2 id="beyond-title" className="h2">Beyond the screen.</h2>
        <div className="beyond">
          {beyond.map((b) => (
            <div key={b.label}>
              <h3 className="beyond__label">{b.label}</h3>
              <p>{b.text}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
