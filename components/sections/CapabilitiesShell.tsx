import Image from 'next/image';
import { CapabilitiesList } from '@/components/ui/CapabilitiesList';
import { ChapterHeader } from '@/components/ui/ChapterHeader';
import { portfolioContent } from '@/data/portfolio';

/**
 * CapabilitiesShell — RSC
 *
 * Section #07 — Core Capabilities
 * Surface class: on-accent (--accent background, --on-accent foreground)
 * Reference: Multiplied right aura art + 4 numbered capability rows + closing CTA
 * Evidence: E-020
 */
export function CapabilitiesShell() {
  const { capabilities } = portfolioContent;

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="chapter on-accent services"
    >
      <div className="services__art" aria-hidden="true" data-parallax="-8">
        <Image
          src="/illustrations/services/wanderer-services.webp"
          alt=""
          width={1536}
          height={1024}
          sizes="(max-width: 899px) 120vw, min(58vw, 54rem)"
          data-zoom-from="1.08"
          data-zoom="1"
        />
      </div>

      <ChapterHeader
        number="07"
        urdu="باب ہفتم"
        chapterName="Capabilities"
        titlePrefix="Core Capabilities"
        intro="Full-stack engineering, grounded AI pipelines, and technical leadership—each backed by deployed products and club workshops."
        titleId="capabilities-title"
      />

      <CapabilitiesList items={capabilities} />

      <div className="svc__cta" data-reveal="up">
        <a className="btn" href="#contact" data-magnetic="true">
          Get in touch <span className="arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
