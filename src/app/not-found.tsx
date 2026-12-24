import Link from "next/link";
import { Arrow } from "@/components/Arrow";

export default function NotFound() {
  return (
    <section className="missing wrap">
      <h1>This square is still blank</h1>
      <p>There’s no page at this address.</p>
      <Link href="/#works" className="button">
        See the works <Arrow />
      </Link>
    </section>
  );
}
