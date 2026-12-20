import Image from "next/image";
import { stamps } from "../data";
import { Reveal } from "./Reveal";

/** Wax-seal stamps for the tech stack, shown after the Projects section. */
export function Toolbox() {
  return (
    <Reveal as="section" id="toolbox" className="section toolbox" aria-labelledby="toolbox-title">
      <h3 id="toolbox-title" className="display-heading small">
        the <em>toolbox</em>
      </h3>
      <ul className="stamps">
        {stamps.map((s, i) => (
          <li key={s.label} className="stamp-item" style={{ "--i": i } as React.CSSProperties}>
            <a className="stamp-link" href={s.docs} target="_blank" rel="noopener noreferrer">
              <span className="stamp-img">
                <Image src={s.src} alt="" fill sizes="80px" />
              </span>
              <span className="stamp-label type">{s.label}</span>
              <span className="sr-only"> documentation (opens in new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
