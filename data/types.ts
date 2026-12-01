/**
 * Verification status for every public personal claim, link, or asset.
 * Ensures unconfirmed items are explicitly surfaced as candidate or TBD rather than fabricated.
 */
export type VerificationStatus = 'verified' | 'candidate' | 'tbd';

export interface VerifiableValue<T = string> {
  value: T | null;
  status: VerificationStatus;
  note?: string;
}

export type ThemeId = 'blood' | 'aged' | 'indigo' | 'moss';

export type SurfaceClass = 'on-paper' | 'on-paper-2' | 'on-ink' | 'on-accent';

export type ChapterAnchorId =
  | 'opening'
  | 'work'
  | 'stack'
  | 'story'
  | 'experience'
  | 'receipts'
  | 'capabilities'
  | 'contact';

export interface ChapterDefinition {
  number: string;
  urdu: string;
  id: ChapterAnchorId;
  title: string;
  navLabel?: string;
  surface: SurfaceClass;
}

export interface ProjectFlowStep {
  number: string;
  label: string;
  detail: string;
}

export interface ProjectGalleryShot {
  id: string;
  image?: string;
  alt: string;
  caption: string;
  variant?: 'desktop' | 'phone';
  isPlaceholder?: boolean;
}

export type CaseStudyApprovalStatus = 'draft' | 'approved';

export interface ProjectCaseStudy {
  category: string;
  tagline: string;
  statusLabel: string;
  recognition?: string;
  problem: string;
  solution: string;
  cutSubtitle: string;
  highlights: string[];
  flowTitle: string;
  flowSteps: ProjectFlowStep[];
  gallery: ProjectGalleryShot[];
  outcome: string;
  note?: string;
  seoTitle: string;
  seoDescription: string;
}

export interface ProjectItem {
  index: string;
  slug: string;
  name: string;
  featured: boolean;
  role: VerifiableValue<string>;
  badge: VerifiableValue<string>;
  summary: VerifiableValue<string>;
  stack: string[];
  stackStatus: VerificationStatus;
  coverImage?: string;
  coverAlt?: string;
  repoUrl: VerifiableValue<string>;
  demoUrl: VerifiableValue<string>;
  caseStudyStatus: CaseStudyApprovalStatus;
  caseStudy: ProjectCaseStudy;
}

export interface ArchiveProjectItem {
  id: string;
  archiveNumber: 'A1' | 'A2' | 'A3' | 'A4';
  title: string;
  shortTitle: string;
  fullName: string;
  description: string;
  category: string;
  githubUrl: string;
  liveUrl?: string;
  stack: string[];
  sourceReferences: string[];
  navigationType: 'external';
  spineScale?: number;
}

export interface SkillLayer {
  index: string;
  name: string;
  subtitle: string;
  technologies: string[];
  usedIn: string[];
  status: VerificationStatus;
  accentCard?: boolean;
}

export interface StoryPanelItem {
  index: string;
  variant: 'place' | 'quote' | 'deadline' | 'now' | 'motto';
  heading: string;
  body: VerifiableValue<string>;
  note?: string;
}

export interface PolaroidPlaceholder {
  id: string;
  src: string;
  width: number;
  height: number;
  objectPosition?: string;
  caption: VerifiableValue<string>;
  alt: string;
  status: VerificationStatus;
}

export interface ExperienceItem {
  index: string;
  title: string;
  organization: string;
  period: VerifiableValue<string>;
  kind: string;
  highlights: string[];
  tags: string[];
  status: VerificationStatus;
}

export type EvidenceClassification =
  | 'CERTIFICATE_PROVIDED'
  | 'USER_PROVIDED_ANNOUNCEMENT'
  | 'LINK_VERIFIED'
  | 'VERIFICATION_PENDING'
  | 'EXPIRED_CREDENTIAL';

export interface ReceiptEvidenceLink {
  label: string;
  url: string;
  verified: boolean;
}

export interface ReceiptCredential {
  id: string;
  index: string;
  title: string;
  fullName: string;
  issuer: string;
  credentialType: string;
  issueDate: string;
  expirationDate?: string;
  detail: VerifiableValue<string>;
  highlights?: string[];
  skills?: string[];
  evidenceClassification: EvidenceClassification;
  evidenceNote: string;
  evidenceLinks?: ReceiptEvidenceLink[];
  certificateImage?: string;
  credentialUrl: VerifiableValue<string>;
  status: VerificationStatus;
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  proofLabels: string[];
  status: VerificationStatus;
}

export interface SocialDestination {
  platform: 'GitHub' | 'LinkedIn' | 'Resume' | 'Email';
  handle: VerifiableValue<string>;
  url: VerifiableValue<string>;
}

export interface PortfolioContent {
  identity: {
    firstName: string;
    lastName: string;
    fullName: string;
    monogram: string;
    handle: VerifiableValue<string>;
    eyebrow: VerifiableValue<string>;
    lede: VerifiableValue<string>;
    ledeEmphasis?: string;
    now: VerifiableValue<string>;
    stackSummary: VerifiableValue<string>;
    availability: VerifiableValue<string>;
    location: string;
  };
  projects: ProjectItem[];
  archiveProjects: ArchiveProjectItem[];
  skillLayers: SkillLayer[];
  statementText: string[];
  openingTapes: {
    trackA: string[];
    trackB: string[];
  };
  storyPanels: StoryPanelItem[];
  offThePage: PolaroidPlaceholder[];
  experiences: ExperienceItem[];
  receipts: ReceiptCredential[];
  capabilities: CapabilityItem[];
  contact: {
    prompt: string;
    email: VerifiableValue<string>;
    socials: SocialDestination[];
  };
  footer: {
    volumeLabel: string;
    leadershipCredit: string;
    stackCredit: string;
    copyrightYear: string;
  };
}
