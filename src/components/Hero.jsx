import Elias from '@/components/ui/elias-author-hero';
import { personalInfo, projects, socialLinks } from '../data/portfolio';

const BOOK_THEMES = [
  {
    art: 'lamp',
    colors: { cover: '#0A1020', type: '#0A0F1C', spine: '#38BDF8' },
  },
  {
    art: 'days',
    colors: { cover: '#0F182E', type: '#0A0F1C', spine: '#1D4ED8' },
  },
  {
    art: 'path',
    colors: { cover: '#111C38', type: '#0A0F1C', spine: '#60A5FA' },
  },
  {
    art: 'sunrise',
    colors: { cover: '#0B1324', type: '#0A0F1C', spine: '#0284C7' },
  },
];

export default function Hero() {
  const featuredBooks = projects.slice(0, 4).map((project, idx) => {
    const theme = BOOK_THEMES[idx % BOOK_THEMES.length];
    const words = project.title.split(' ');
    const mid = Math.ceil(words.length / 2);
    const coverLines =
      words.length > 1
        ? [words.slice(0, mid).join(' '), words.slice(mid).join(' ')]
        : [project.title];

    return {
      label: project.title,
      title: project.title,
      coverLines,
      topics: project.tech.slice(0, 2),
      art: theme.art,
      colors: theme.colors,
      chapter: project.category,
      chapterTitle: project.role,
      text: project.shortDescription,
    };
  });

  const activeSocials = socialLinks
    .filter((s) => Boolean(s.url))
    .map((s) => ({ label: s.name, href: s.url }));

  return (
    <Elias
      name={{ first: 'ADITYA', last: 'TAMTA' }}
      intro={{
        roles: personalInfo.rotatingRoles,
        headline: ['Backend systems,', 'AI & ML in Python.'],
        description: personalInfo.tagline,
      }}
      portrait={
        personalInfo.avatarUrl
          ? {
              src: personalInfo.avatarUrl,
              alt: `${personalInfo.name} overlooking snowy mountain peaks`,
              width: 800,
              height: 800,
            }
          : undefined
      }
      books={featuredBooks}
      bookCard={{
        href: '#projects',
        open: 'Open project preview:',
        close: 'Close and show next project:',
        folio: '01',
      }}
      letter={{
        eyebrow: 'Build Log',
        greeting: 'Dear visitor,',
        stamp: 'SHIP IT',
        postmark: 'DEV',
        seal: personalInfo.initials,
        sealing: 'Next build',
        counter: 'Note',
        messages: [
          'Good software feels effortless because someone sweated the edge cases.',
          'From autonomous AppSec pipelines to local-first AI tools, I build things people actually use.',
          'Scroll down to explore the interactive project folders and case studies.',
        ],
      }}
      splash={{
        drawAt: 0.05,
        drawDuration: 0.45,
        floodAt: 0.4,
        floodDuration: 0.4,
        openAt: 0.85,
        openDuration: 0.55,
      }}
      socialLinks={activeSocials}
    />
  );
}
