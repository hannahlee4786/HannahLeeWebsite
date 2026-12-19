import Image from "next/image";
import { notes, photos, photoStrip } from "../data";
import { Tape } from "./Doodles";
import { Draggable } from "./Draggable";
import { Reveal } from "./Reveal";
import { StickerSheet } from "./StickerSheet";

const PHOTO_TILTS = [-5, 4, -2, 6, -7, 5];

/** A tiny text file that unfolds when clicked (native <details>, so it works without JS). */
function TextFile({ file, text, open = false }: { file: string; text: string; open?: boolean }) {
  return (
    <details className="txt" open={open}>
      <summary>
        <span className="txt-icon" aria-hidden="true">
          <span />
        </span>
        <span className="type">{file}</span>
      </summary>
      <p className="txt-body type">{text}</p>
    </details>
  );
}

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <header className="section-head">
        <h2 id="about-title" className="display-heading">
          a little <em>about me</em>
        </h2>
        <p className="annotation hand section-note" aria-hidden="true">
          (the person behind the code)
        </p>
      </header>

      <div className="about-grid">
        <div className="about-left">
          <Reveal className="files">
            <p className="files-label hand">open a file ↓</p>
            {notes.map((n, i) => (
              <TextFile key={n.file} file={n.file} text={n.text} open={i === 0} />
            ))}
          </Reveal>
          <Reveal delay={120}>
            <StickerSheet />
          </Reveal>
        </div>

        <div className="photo-pile" role="group" aria-label="Photos">
          {photos.map((p, i) => (
            <Draggable key={p.src} className={`polaroid pile-${i}`} rotate={PHOTO_TILTS[i]}>
              {i % 2 === 0 && <Tape color={(["butter", "sky", "lilac"] as const)[i / 2]} className="tape-top" />}
              <span className="polaroid-img">
                <Image src={p.src} alt={p.alt} fill sizes="(max-width: 767px) 45vw, 220px" draggable={false} />
              </span>
              <p className="polaroid-caption hand">{p.caption}</p>
            </Draggable>
          ))}
          <Draggable className="strip pile-strip" rotate={8}>
            <Image src={photoStrip.src} alt={photoStrip.alt} width={110} height={330} draggable={false} />
          </Draggable>
        </div>
      </div>
    </section>
  );
}
