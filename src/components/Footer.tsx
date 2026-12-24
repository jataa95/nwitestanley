import Link from "next/link";
import { site, works } from "@/content/site";
import { DustName } from "./DustName";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <nav className="footer-works" aria-label="All works">
            {works.map((w) => (
              <Link key={w.slug} href={`/works/${w.slug}`}>
                {w.title}
              </Link>
            ))}
          </nav>
          <nav className="footer-social" aria-label="Social">
            <a href={site.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            {site.elsewhere.map((e) => (
              <a key={e.label} href={e.url} target="_blank" rel="noreferrer">
                {e.label}
              </a>
            ))}
          </nav>
        </div>
        <DustName />
        <div className="footer-end">
          <p>© 2026 {site.fullName}. All works and images belong to the artist.</p>
          <p>
            Site by{" "}
            <a href="https://ojdzn.vercel.app/?ref=nwitestanley" target="_blank" rel="noreferrer">
              oj.dzn
            </a>
          </p>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
