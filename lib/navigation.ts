import type { ChapterDefinition } from '@/data/types';

export const CHAPTERS: ChapterDefinition[] = [
  {
    number: '01',
    urdu: 'باب اوّل',
    id: 'opening',
    title: 'Opening',
    surface: 'on-paper',
  },
  {
    number: '02',
    urdu: 'باب دوم',
    id: 'work',
    title: 'Selected Work',
    navLabel: 'Work',
    surface: 'on-paper-2',
  },
  {
    number: '03',
    urdu: 'باب سوم',
    id: 'stack',
    title: 'The Stack',
    navLabel: 'Stack',
    surface: 'on-ink',
  },
  {
    number: '04',
    urdu: 'باب چہارم',
    id: 'story',
    title: 'The Author',
    navLabel: 'About',
    surface: 'on-paper',
  },
  {
    number: '05',
    urdu: 'باب پنجم',
    id: 'experience',
    title: 'Experience',
    surface: 'on-paper-2',
  },
  {
    number: '06',
    urdu: 'باب ششم',
    id: 'receipts',
    title: 'Credentials',
    surface: 'on-paper',
  },
  {
    number: '07',
    urdu: 'باب ہفتم',
    id: 'capabilities',
    title: 'Capabilities',
    surface: 'on-accent',
  },
  {
    number: '08',
    urdu: 'باب ہشتم',
    id: 'contact',
    title: 'Contact',
    navLabel: 'Contact',
    surface: 'on-ink',
  },
];

export const PRIMARY_NAV_CHAPTERS = CHAPTERS.filter((chapter) => Boolean(chapter.navLabel));
