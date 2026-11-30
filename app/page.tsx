import { HydrationMarker } from '@/components/motion/HydrationMarker';
import { CapabilitiesShell } from '@/components/sections/CapabilitiesShell';
import { ChessSection } from '@/components/sections/chess/ChessSection';
import { ContactShell } from '@/components/sections/ContactShell';
import { ExperienceShell } from '@/components/sections/ExperienceShell';
import { HeroShell } from '@/components/sections/HeroShell';
import { ReceiptsShell } from '@/components/sections/ReceiptsShell';
import { StackShell } from '@/components/sections/StackShell';
import { StoryShell } from '@/components/sections/StoryShell';
import { WorkShell } from '@/components/sections/WorkShell';
import { TapesDivider } from '@/components/ui/TapesDivider';
import { portfolioContent } from '@/data/portfolio';

export default function HomePage() {
  const { openingTapes, identity, contact } = portfolioContent;
  const sameAs = contact.socials
    .map((s) => s.url.value)
    .filter((url): url is string => Boolean(url));

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: identity.fullName,
    jobTitle: 'Full-Stack Developer & AI Engineer',
    affiliation: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'Shadan College of Engineering and Technology',
      },
      {
        '@type': 'Organization',
        name: 'NEXUS Coding Club',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <HeroShell />
      <TapesDivider
        variant="ink-paper"
        trackA={openingTapes.trackA}
        trackB={openingTapes.trackB}
      />
      <WorkShell />
      <TapesDivider
        variant="ink-accent"
        trackA={openingTapes.trackA}
        trackB={openingTapes.trackB}
      />
      <StackShell />
      <StoryShell />
      <ExperienceShell />
      <ReceiptsShell />
      <ChessSection />
      <TapesDivider
        variant="paper-ink"
        trackA={openingTapes.trackA}
        trackB={openingTapes.trackB}
      />
      <CapabilitiesShell />
      <ContactShell />
      <HydrationMarker />
    </>
  );
}
