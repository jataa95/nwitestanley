import Image from "next/image";
import Link from "next/link";
import { priceOf, type Work } from "@/content/site";

export function WorkCard({ work }: { work: Work }) {
  return (
    <Link href={`/works/${work.slug}`} className={`card${work.onPaper ? " on-paper" : ""}`}>
      <Image src={`/works/${work.slug}-sm.webp`} alt={work.alt} width={work.width} height={work.height} />
      <span className="card-row">
        <strong>{work.title}</strong>
        <span>{priceOf(work)}</span>
      </span>
      <span className="card-medium">
        {work.medium.split(" on Strathmore")[0]}
        {work.size && `, ${work.size}`}
      </span>
    </Link>
  );
}
