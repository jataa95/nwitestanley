import Link from "next/link";
import { site, works } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <nav aria-label="Works">
          {works.map((w) => (
            <Link key={w.slug} href={`/works/${w.slug}`}>
              {w.title}
            </Link>
          ))}
        </nav>
        <nav aria-label="Elsewhere">
          <a href={site.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          {site.elsewhere.map((e) => (
            <a key={e.label} href={e.url} target="_blank" rel="noreferrer">
              {e.label}
            </a>
          ))}
        </nav>
        <p>
          © 2026 {site.fullName}. All works and images belong to the artist.
          <br />
          Site by{" "}
          <a href="https://ojdzn.vercel.app/?ref=nwitestanley" target="_blank" rel="noreferrer">
            oj.dzn
          </a>
        </p>
      </div>
    </footer>
  );
}
