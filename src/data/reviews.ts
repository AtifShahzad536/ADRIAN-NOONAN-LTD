export interface ReviewThemeCard {
  id: string;
  number: string;
  tag: string;
  title: string;
  summary: string;
}

export const REVIEW_THEME_CARDS: ReviewThemeCard[] = [
  {
    id: 'period-expertise',
    number: '01',
    tag: 'Period Homes',
    title: 'Victorian & period property expertise',
    summary:
      'Customers consistently highlight confident handling of older North London homes—from lime mortar repointing and exterior brickwork to sympathetic interior refurbishment and conservation area work.',
  },
  {
    id: 'tidy-workmanship',
    number: '02',
    tag: 'Tidy Team',
    title: 'Professional, polite & tidy workmanship',
    summary:
      'Reviews frequently note a courteous, reliable small team who protect living spaces, keep the site orderly at the end of each day and deliver a clean, careful finish.',
  },
  {
    id: 'oversight-communication',
    number: '03',
    tag: 'Personal Oversight',
    title: 'Clear communication & personal oversight',
    summary:
      'Homeowners value that Adrian personally oversees the work, provides clear costings upfront and keeps communication straightforward throughout the job.',
  },
];
