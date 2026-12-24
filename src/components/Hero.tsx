import Link from "next/link";
import { Arrow } from "./Arrow";
import { Drawing } from "./Drawing";

export function Hero() {
  return (
    <section className="hero">
      <Drawing />
      <h1>
        <span>Stanley</span> <span>Nwite</span>
      </h1>
      <div className="hero-text">
        <p>
          Hyperrealism in graphite and charcoal. Myth, grief, faith and resilience, drawn by hand in Nigeria and
          collected internationally.
        </p>
        <Link href="#works" className="button">
          See the works <Arrow />
        </Link>
      </div>
    </section>
  );
}
