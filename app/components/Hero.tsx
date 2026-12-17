import Image from "next/image";
import { letterSets, profile } from "../data";
import { Arrow, Scribble, Tape } from "./Doodles";
import { Draggable } from "./Draggable";
import { Letters } from "./Letters";
import { ResumeButton } from "./Resume";

/** Bottle-cap links (the caps are from the original site). */
export function CapLinks() {
  return (
    <ul className="caps" aria-label="Links">
      <li>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="cap">
          <Image src="/images/aboutMe/github.png" alt="" width={56} height={56} />
          <span>github</span>
          <span className="sr-only">(opens in new tab)</span>
        </a>
      </li>
      <li>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="cap">
          <Image src="/images/aboutMe/linkedin.png" alt="" width={56} height={56} />
          <span>linkedin</span>
          <span className="sr-only">(opens in new tab)</span>
        </a>
      </li>
      <li>
        <a href={`mailto:${profile.email}`} className="cap">
          <Image src="/images/aboutMe/gmail.png" alt="" width={56} height={56} />
          <span>email</span>
        </a>
      </li>
      <li>
        <ResumeButton className="cap cap-file">
          <span className="file-glyph" aria-hidden="true">
            <span>PDF</span>
          </span>
          <span>resume</span>
        </ResumeButton>
      </li>
    </ul>
  );
}

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="hero-text">
        <p className="kicker type">hello, world! i&apos;m</p>
        <h1 id="hero-name" className="hero-name">
          <span className="sr-only">{profile.name}</span>
          <Letters set={letterSets.name} height={92} variant="ransom" words={[6, 3]} />
        </h1>
        <p className="hero-lede">
          a software engineer who enjoys solving problems through <em>creativity</em> and code
        </p>
        <p className="hero-meta">
          <Scribble note="computer science @ the university of southern california">cs @ usc</Scribble>
          <span aria-hidden="true"> · </span>
          <Scribble note="pleasanton native ♡">bay area</Scribble>
          <span aria-hidden="true"> · </span>
          <Scribble note="best food + cafes :)">los angeles</Scribble>
        </p>
        <p className="hero-blurb">
          from mobile to full-stack apps, always building!
        </p>
        <CapLinks />
      </div>

      <div className="hero-collage">
        <Draggable className="polaroid hero-photo" rotate={-4}>
          <Tape color="pink" className="tape-top" />
          <Image
            src={profile.headshot}
            alt={`Portrait of ${profile.name}`}
            width={300}
            height={386}
            priority
            sizes="(max-width: 767px) 60vw, 300px"
            draggable={false}
          />
          <p className="polaroid-caption hand">meee!</p>
        </Draggable>

        <Draggable className="sticky-note hero-note" rotate={5}>
          <p className="type note-label">currently:</p>
          <p className="hand">{profile.now.toLowerCase()}</p>
        </Draggable>

        <Draggable className="sticker hero-bow" rotate={-12}>
          <Image src="/images/experiences/pink-bow.png" alt="" width={110} height={110} draggable={false} />
        </Draggable>
        <Draggable className="sticker hero-star" rotate={10}>
          <Image src="/images/aboutMe/green-star.png" alt="" width={84} height={84} draggable={false} />
        </Draggable>
        <Draggable className="sticker hero-flower" rotate={-8}>
          <Image src="/images/aboutMe/blue-flower-2.png" alt="" width={78} height={78} draggable={false} />
        </Draggable>

        <p className="annotation hand hero-hint" aria-hidden="true">
          <span className="hint-mouse">psst! you can drag stuff around</span>
          <span className="hint-touch">psst! tap around, things are interactive</span>
          <Arrow shape="curlLeft" />
        </p>
      </div>
    </section>
  );
}
