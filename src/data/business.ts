export const BUSINESS_INFO = {
  name: 'Adrian Noonan Ltd',
  shortName: 'ADRIAN NOONAN LTD',
  subtitle: 'Building & Refurbishment',
  location: 'Kentish Town, North London NW5',
  shortLocation: 'Kentish Town, North London',
  established: 2012,
  companyNumber: '08235490',
  phoneLandline: '020 7485 6278',
  phoneLandlineHref: 'tel:02074856278',
  phoneMobile: '07916 324991',
  phoneMobileHref: 'tel:07916324991',
  email: 'adrian_noonan_6@hotmail.com',
  emailHref: 'mailto:adrian_noonan_6@hotmail.com',
  whichProfileUrl: 'https://trustedtraders.which.co.uk/businesses/adrian-noonan-ltd/',
  trust: {
    rating: '4.8',
    ratingScale: '5',
    reviewCount: 36,
    recommendedPercent: '100%',
    customerService: '5.0',
    quality: '4.9',
    endorsement: 'Which? Trusted Trader',
  },
  areas: {
    base: 'Kentish Town NW5',
    locations: [
      {
        id: 'kentish-town',
        name: 'Kentish Town NW5',
        subtitle: 'Victorian terraces',
        caption: 'Confirmed base — prompt site visits and personal project oversight.',
        isBase: true,
      },
      {
        id: 'dartmouth-park',
        name: 'Dartmouth Park',
        subtitle: 'Period homes',
        caption: 'Sympathetic brickwork, sash window care and interior refurbishment.',
        isBase: false,
      },
      {
        id: 'tufnell-park',
        name: 'Tufnell Park',
        subtitle: 'Family houses',
        caption: 'Extensions, plastering, decorating and whole-house updates.',
        isBase: false,
      },
      {
        id: 'camden',
        name: 'Camden',
        subtitle: 'Terraced streets',
        caption: 'Exterior repairs, lime mortar repointing and roofing upkeep.',
        isBase: false,
      },
      {
        id: 'hampstead',
        name: 'Hampstead',
        subtitle: 'Heritage facades',
        caption: 'Careful conservation-minded masonry, joinery and decorating.',
        isBase: false,
      },
      {
        id: 'highgate',
        name: 'Highgate',
        subtitle: 'Period properties',
        caption: 'Roof repairs, guttering, painting and traditional carpentry.',
        isBase: false,
      },
    ],
    note: 'Please get in touch to check coverage for your street.',
  },
} as const;

export const WHY_CHOOSE_REASONS = [
  {
    number: '01',
    title: 'Adrian personally oversees work',
    description:
      'From initial site visit through to completion, Adrian remains directly involved on site—maintaining clear standards across every trade.',
  },
  {
    number: '02',
    title: 'Small skilled team',
    description:
      'Work is carried out by a dedicated, experienced team rather than an unfamiliar rotation of subcontractors, ensuring continuity in your home.',
  },
  {
    number: '03',
    title: 'Period property care',
    description:
      'Practical experience with North London Victorian terraces, lime mortar repointing, timber sash windows and conservation area considerations.',
  },
  {
    number: '04',
    title: 'Clear communication',
    description:
      'Written costings before work begins, respectful daily housekeeping and straightforward updates from start to finish.',
  },
] as const;

export const HOW_IT_WORKS_STAGES = [
  {
    step: '01',
    title: 'Enquiry',
    description: 'Call or send your details with a brief outline and photographs of the property.',
    tags: ['Telephone or online form', 'Attach property photos'],
  },
  {
    step: '02',
    title: 'Visit and Quote',
    description: 'Adrian visits the property to inspect the work and provide a clear written costing.',
    tags: ['On-site assessment', 'Written costing'],
  },
  {
    step: '03',
    title: 'Agree the Work',
    description: 'Confirm the scope, materials and schedule together before any work begins.',
    tags: ['Materials & finish', 'Agreed start date'],
  },
  {
    step: '04',
    title: 'Build and Finish',
    description: 'Tidy, well-managed work by our small team with regular updates through to handover.',
    tags: ['Personal oversight', 'Clean handover'],
  },
] as const;
