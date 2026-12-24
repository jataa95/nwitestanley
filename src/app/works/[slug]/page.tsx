import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { Enquire } from "@/components/Enquire";
import { Light } from "@/components/Light";
import { Loupe } from "@/components/Loupe";
import { Motion } from "@/components/Motion";
import { getWork, priceOf, site, works } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const work = getWork((await params).slug);
  if (!work) return {};
  const description = `${work.medium}${work.size ? `, ${work.size}` : ""}. ${work.story[0]}`;
  return {
    title: work.title,
    description,
    alternates: { canonical: `/works/${work.slug}` },
    openGraph: {
      title: `${work.title} by ${site.name}`,
      description,
      images: [{ url: `/works/${work.slug}.webp`, width: work.width, height: work.height, alt: work.alt }],
    },
  };
}

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const index = works.findIndex((w) => w.slug === slug);
  if (index < 0) notFound();
  const work = works[index];
  const next = works[(index + 1) % works.length];

  return (
    <>
      <Motion />
      <article className="work-page wrap">
        <Loupe work={work} />
        <div className="work-info">
          <h1>{work.title}</h1>
          <div className="story">
            {work.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="facts">
            <div>
              <dt>Medium</dt>
              <dd>{work.medium}</dd>
            </div>
            {work.size && (
              <div>
                <dt>Size</dt>
                <dd>{work.size}</dd>
              </div>
            )}
            {work.award && (
              <div>
                <dt>Award</dt>
                <dd>{work.award}</dd>
              </div>
            )}
            <div>
              <dt>Price</dt>
              <dd>{priceOf(work)}</dd>
            </div>
          </dl>
          <a href="#enquire" className="button">
            Ask about this work <Arrow />
          </a>
        </div>
      </article>

      <Link href={`/works/${next.slug}`} className="next-work wrap">
        <span>
          Next work
          <strong>
            <Light>{next.title}</Light>
          </strong>
        </span>
        <Image src={`/works/${next.slug}-sm.webp`} alt="" width={next.width} height={next.height} />
      </Link>

      <Enquire key={work.slug} work={work.slug} />
    </>
  );
}
