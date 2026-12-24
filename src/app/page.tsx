import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { Compare } from "@/components/Compare";
import { Enquire } from "@/components/Enquire";
import { Hero } from "@/components/Hero";
import { WorkCard } from "@/components/WorkCard";
import { getWork, priceOf, quote, recognition, site, works } from "@/content/site";

const merman = getWork("cry-of-a-merman")!;
const wall = works.filter((w) => w !== merman);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  jobTitle: "Hyperrealism artist",
  nationality: "Nigerian",
  description: site.description,
  url: site.url,
  sameAs: [site.instagram, ...site.elsewhere.map((e) => e.url)],
  award: ["American Art Awards 2023, 1st place, Charcoal/Graphite – Figure"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />

      <section className="quote wrap" aria-label="In the artist’s words">
        <blockquote>
          <p>“{quote.text}”</p>
          <footer>
            Stanley Nwite, to{" "}
            <a href={quote.url} target="_blank" rel="noreferrer">
              {quote.source}
            </a>
          </footer>
        </blockquote>
      </section>

      <section id="works" className="works wrap" aria-labelledby="works-title">
        <header className="section-head">
          <h2 id="works-title">Selected works</h2>
          <p>
            Eight originals in graphite, charcoal, pastel and coloured pencil. Open one to look closer, read its
            story and ask about it.
          </p>
        </header>
        <div className="wall wall-a">
          {wall.slice(0, 4).map((w) => (
            <WorkCard key={w.slug} work={w} />
          ))}
        </div>
      </section>

      <section className="merman" aria-labelledby="merman-title">
        <div className="wrap merman-grid">
          <Link href={`/works/${merman.slug}`} className="merman-art" aria-label={`View ${merman.title}`}>
            <Image src="/works/cry-of-a-merman.webp" alt={merman.alt} width={merman.width} height={merman.height} />
          </Link>
          <div className="merman-text">
            <h2 id="merman-title">{merman.title}</h2>
            {merman.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <Link href={`/works/${merman.slug}`} className="button light">
              View the work <Arrow />
            </Link>
          </div>
          <figure className="merman-scale">
            <Image
              src="/studio/merman-scale.webp"
              alt="Stanley Nwite standing beside Cry of a Merman. The canvas reaches almost to his shoulder and is wider than he is tall."
              width={1111}
              height={975}
            />
          </figure>
          <dl className="facts">
            <div>
              <dt>Size</dt>
              <dd>{merman.size}</dd>
            </div>
            <div>
              <dt>Medium</dt>
              <dd>{merman.medium}</dd>
            </div>
            <div>
              <dt>Award</dt>
              <dd>{merman.award}</dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>{priceOf(merman)}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="works wrap" aria-label="More works">
        <div className="wall wall-b">
          {wall.slice(4).map((w) => (
            <WorkCard key={w.slug} work={w} />
          ))}
        </div>
      </section>

      <section id="process" className="process" aria-labelledby="process-title">
        <div className="wrap process-grid">
          <div className="process-text">
            <h2 id="process-title">Square by square</h2>
            <p>
              The surface is gridded and outlined first. Then each area is taken all the way to its finished tone, so
              a completed drawing sits right beside bare paper until the very end.
            </p>
            <blockquote>
              <p>
                “Over 360 hours across three weeks, I drew this intimate portrait as a symbol of hopeful persistence
                and rebirth.”
              </p>
              <footer>
                On <Link href="/works/rose-out-of-concrete">Rose out of Concrete</Link>
              </footer>
            </blockquote>
          </div>
          <Compare />
        </div>
      </section>

      <section id="artist" className="artist wrap" aria-labelledby="artist-title">
        <Image
          className="artist-photo"
          src="/studio/stanley-nwite.webp"
          alt="Stanley Nwite in a yellow polo shirt, one hand resting on the edge of a large canvas."
          width={421}
          height={560}
        />
        <div className="artist-text">
          <h2 id="artist-title">{site.fullName}</h2>
          <p className="lead">
            An award-winning hyperrealism artist from Nigeria, making conceptual and symbolic works in graphite and
            charcoal that are collected internationally.
          </p>
          <blockquote>
            <p>
              “My art explores Black identity and consciousness through large-scale, hyperrealistic drawings that
              balance the spiritual with the confrontational. I aim for truth over comfort, asking jarring questions
              that challenge the viewer.”
            </p>
            <p>
              “I do not create from a place of knowing everything; I create because I refuse to ignore the things that
              demand to be understood.”
            </p>
            <footer>
              To{" "}
              <a href={site.boldJourney} target="_blank" rel="noreferrer">
                Bold Journey, August 2026
              </a>
            </footer>
          </blockquote>
          <p>
            Stanley is working on a new series and is open to collaborations with curators, collections and institutions.
          </p>
          <a className="text-link" href={site.instagram} target="_blank" rel="noreferrer">
            Follow {site.handle} on Instagram
          </a>
        </div>
      </section>

      <section id="recognition" className="recognition wrap" aria-labelledby="recognition-title">
        <div className="recognition-list">
          <h2 id="recognition-title">Prizes, shows and press</h2>
          <ul>
            {recognition.map((r) => (
              <li key={r.title}>
                <span className="when">{r.when}</span>
                <div>
                  <h3>
                    {r.url ? (
                      <a href={r.url} target="_blank" rel="noreferrer">
                        {r.title}
                      </a>
                    ) : (
                      r.title
                    )}
                  </h3>
                  <p>{r.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <figure>
          <Image
            src="/studio/meam-hall.webp"
            alt="Exhibition poster for MEAM Hall, 12 December 2025 to 26 April 2026, showing Nwite’s drawing of a man looking up from beneath a lace veil."
            width={1080}
            height={1080}
          />
          <figcaption>Poster for the MEAM Hall group exhibition</figcaption>
        </figure>
      </section>

      <Enquire />
    </>
  );
}
