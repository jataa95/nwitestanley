import Image from "next/image";
import { Compare } from "@/components/Compare";
import { Enquire } from "@/components/Enquire";
import { Room } from "@/components/Room";
import { recognition, site } from "@/content/site";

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
      <Room />

      <section id="artist" className="voice wrap" aria-labelledby="artist-title">
        <h2 id="artist-title">“I aim for truth over comfort.”</h2>
        <div className="voice-body">
          <figure>
            <Image
              src="/studio/merman-scale.webp"
              alt="Stanley Nwite standing beside Cry of a Merman. The canvas stands almost shoulder high."
              width={1111}
              height={975}
            />
            <figcaption>With Cry of a Merman, 5.5 × 6.5 ft</figcaption>
          </figure>
          <div>
            <p className="lead">
              {site.fullName} is an award-winning hyperrealism artist from Nigeria. The conceptual, symbolic works in
              graphite and charcoal are collected internationally.
            </p>
            <blockquote>
              <p>
                “My art explores Black identity and consciousness through large-scale, hyperrealistic drawings that
                balance the spiritual with the confrontational.”
              </p>
              <p>
                “I do not create from a place of knowing everything; I create because I refuse to ignore the things
                that demand to be understood.”
              </p>
              <footer>
                Stanley Nwite, to{" "}
                <a href={site.boldJourney} target="_blank" rel="noreferrer">
                  Bold Journey
                </a>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section id="process" className="process wrap" aria-labelledby="process-title">
        <Compare />
        <div>
          <h2 id="process-title">“Mastery is not rushed.”</h2>
          <p>
            Pull the line across to watch The Oracle’s Priestess go from half-bare canvas to finished drawing. Each
            area is taken to its final tone before the next begins.
          </p>
        </div>
      </section>

      <section id="recognition" className="recognition wrap" aria-labelledby="recognition-title">
        <h2 id="recognition-title">Prizes, shows and press</h2>
        <ul>
          {recognition.map((r) => (
            <li key={r.title}>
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
              <span>{r.when}</span>
            </li>
          ))}
        </ul>
      </section>

      <Enquire />
    </>
  );
}
