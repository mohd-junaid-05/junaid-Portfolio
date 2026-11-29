import Link from 'next/link';
import Image from 'next/image';
import { HydrationMarker } from '@/components/motion/HydrationMarker';

export default function WorkNotFound() {
  return (
    <>
      <section className="lost on-paper" aria-labelledby="lost-title">
        <div className="art lost__art" aria-hidden="true">
          <Image
            src="/art/hero-silhouette.png"
            alt=""
            fill
            sizes="(max-width: 899px) 100vw, 50vw"
          />
        </div>
        <span className="lost__ghost display outline-text" aria-hidden="true">
          404
        </span>
        <p className="label accent">Missing page</p>
        <h1 id="lost-title" className="display">
          This page was torn out.
        </h1>
        <p>
          The project address does not match anything in this volume. Return to Selected Work to
          explore the available case studies.
        </p>
        <div>
          <Link href="/#work" className="btn">
            Back to all work <span className="arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>
      <HydrationMarker />
    </>
  );
}
