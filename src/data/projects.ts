import hero3 from '../assets/images/hero/hero-3-period-interior.jpg';
import hero4 from '../assets/images/hero/hero-4-craftsman-painting.jpg';
import hero5 from '../assets/images/hero/hero-5-traditional-exterior.jpg';
import svcBrickClean from '../assets/images/services/brick-repointing-clean.jpg';
import svcPlasteringRoller from '../assets/images/services/service-plastering.jpg';
import svcRoofing from '../assets/images/services/service-roofing-carpentry.jpg';
import gallery2 from '../assets/images/gallery/gallery-2-repointing.jpg';
import gallery5 from '../assets/images/gallery/gallery-5-interior-redecoration.jpg';
import gallery6 from '../assets/images/gallery/gallery-6-carpentry-joinery.jpg';

export type ProjectPartId =
  | 'full-refurbishment'
  | 'roof-guttering'
  | 'exterior-repointing'
  | 'plastering-painting'
  | 'rear-extension';

export interface ProjectStagePhoto {
  stage: 'Before' | 'During' | 'After';
  caption: string;
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface HouseProject {
  id: ProjectPartId;
  label: string;
  title: string;
  area: string;
  workDone: string;
  servicesUsed: string[];
  image: string;
  imageAlt: string;
  hotspot: { x: number; y: number };
  stages: ProjectStagePhoto[];
}

export const HOUSE_PROJECTS: HouseProject[] = [
  {
    id: 'full-refurbishment',
    label: 'Full Refurbishment',
    title: 'Victorian Terrace Whole-House Refurbishment',
    area: 'Kentish Town NW5',
    workDone:
      'Coordinated strip-out, structural repairs, plastering, internal carpentry, timber window restoration and full interior redecoration overseen personally by Adrian.',
    servicesUsed: ['Property Refurbishment', 'Plastering', 'Carpentry & Joinery', 'Decorating'],
    image: hero3,
    imageAlt: 'Refurbished reception room with coffered ceiling, fireplace and tall windows',
    hotspot: { x: 42, y: 68 },
    stages: [
      {
        stage: 'Before',
        caption: 'Initial assessment of existing Victorian layout, walls and timber detailing.',
        src: '/images/hero/Hero%20image%201.webp',
        alt: 'Traditional London Victorian terraced house exterior',
        objectPosition: 'center center',
      },
      {
        stage: 'During',
        caption: 'Careful wall preparation, plastering and joinery work across main rooms.',
        src: '/images/hero/Hero%20image%203.webp',
        alt: 'Craftsman painting and finishing period reception room',
        objectPosition: 'center center',
      },
      {
        stage: 'After',
        caption: 'Clean, finished period living room ready for occupation.',
        src: hero3,
        alt: 'Finished reception room with marble fireplace and coffered ceiling',
        objectPosition: 'center center',
      },
    ],
  },
  {
    id: 'roof-guttering',
    label: 'Roof and Guttering',
    title: 'Slate Roof, Flashing & Rainwater Goods Renewal',
    area: 'Highgate & Kentish Town',
    workDone:
      'Replacing slipped slates, renewing lead flashings around chimney stacks and fitting new cast-style guttering and downpipes to keep period masonry dry.',
    servicesUsed: ['Roof Repairs', 'Guttering Replacement', 'Exterior Repairs'],
    image: '/images/hero/Hero%20image%204.webp',
    imageAlt: 'Roofer repairing slate roof tiles and guttering on a North London terrace',
    hotspot: { x: 52, y: 12 },
    stages: [
      {
        stage: 'Before',
        caption: 'Inspection of existing facade, upper roofline and rainwater run-off.',
        src: hero5,
        alt: 'Traditional London brick townhouse facade and upper roofline',
        objectPosition: 'center 58%',
      },
      {
        stage: 'During',
        caption: 'Replacing damaged slates, mortar fillets and gutter brackets.',
        src: svcRoofing,
        alt: 'Slate roof surface and ridge repair',
        objectPosition: 'center center',
      },
      {
        stage: 'After',
        caption: 'Weather-tight roofline protecting the upper-storey brickwork.',
        src: '/images/hero/Hero%20image%204.webp',
        alt: 'Completed slate roof repair on a North London Victorian terrace',
        objectPosition: 'center 40%',
      },
    ],
  },
  {
    id: 'exterior-repointing',
    label: 'Exterior Repointing',
    title: 'Lime Mortar Repointing & Brick Facade Care',
    area: 'Camden & Dartmouth Park',
    workDone:
      'Raking out failed cement mortar, replacing spalled London stock bricks and repointing elevations in breathable lime mortar to prevent trapped damp.',
    servicesUsed: ['Repointing (Lime Mortar)', 'Bricklaying', 'Exterior Repairs'],
    image: gallery2,
    imageAlt: 'Close-up of traditional red brickwork and mortar joints',
    hotspot: { x: 18, y: 54 },
    stages: [
      {
        stage: 'Before',
        caption: 'Weathered mortar joints and damaged face bricks assessed on elevation.',
        src: gallery2,
        alt: 'Close-up of red brickwork and weathered mortar joints',
        objectPosition: 'center center',
      },
      {
        stage: 'During',
        caption: 'Careful raking out and brick-for-brick replacement with lime mortar.',
        src: svcBrickClean,
        alt: 'Clean restored brick wall facade in warm sunlight',
        objectPosition: 'center center',
      },
      {
        stage: 'After',
        caption: 'Tidy, breathable brick facade restored in keeping with neighbouring terraces.',
        src: '/images/hero/Hero%20image%201.webp',
        alt: 'Restored Victorian red brick residential facade',
        objectPosition: 'center center',
      },
    ],
  },
  {
    id: 'plastering-painting',
    label: 'Plastering and Painting',
    title: 'Interior Plaster Skimming & Period Decorating',
    area: 'Tufnell Park & Hampstead',
    workDone:
      'Repairing cracked lath-and-plaster sections, full-room skimming, sanding woodwork and applying durable matte and eggshell finishes across hallways and reception rooms.',
    servicesUsed: ['Plastering', 'Painting & Decorating', 'Timber Window Repair'],
    image: '/images/hero/Hero%20image%203.webp',
    imageAlt: 'Craftsman painting and finishing a period reception room',
    hotspot: { x: 58, y: 36 },
    stages: [
      {
        stage: 'Before',
        caption: 'Preparing walls, ceilings and cornices prior to plaster skimming.',
        src: hero4,
        alt: 'Craftsman on scaffolding preparing wall and ceiling plaster',
        objectPosition: 'center 35%',
      },
      {
        stage: 'During',
        caption: 'Applying smooth coats across walls, coving and woodwork.',
        src: svcPlasteringRoller,
        alt: 'Decorator using a paint roller and tray in a refurbished room',
        objectPosition: 'center 35%',
      },
      {
        stage: 'After',
        caption: 'Calm, even interior walls and freshly painted period panelling.',
        src: gallery5,
        alt: 'Newly decorated period living room interior',
        objectPosition: 'center center',
      },
    ],
  },
  {
    id: 'rear-extension',
    label: 'Rear Extension',
    title: 'Single-Storey Rear Extension & Kitchen Fit-Out',
    area: 'Kentish Town NW5',
    workDone:
      'Building a bright rear extension with matching London brickwork, structural steelwork, roof glazing and complete internal plastering, carpentry and decorating.',
    servicesUsed: ['Extensions', 'Bricklaying', 'Plastering', 'Carpentry & Joinery'],
    image: '/images/hero/Hero%20image%202.webp',
    imageAlt: 'Bright rear kitchen and dining extension with skylight and garden doors',
    hotspot: { x: 78, y: 76 },
    stages: [
      {
        stage: 'Before',
        caption: 'Assessing rear elevation access, drainage and brick tie-in lines.',
        src: hero5,
        alt: 'Period London property exterior context',
        objectPosition: 'center 60%',
      },
      {
        stage: 'During',
        caption: 'Brickwork shell, roofing tie-in, first-fix joinery and plastering.',
        src: gallery6,
        alt: 'Carpentry and joinery bench work during build',
        objectPosition: 'center center',
      },
      {
        stage: 'After',
        caption: 'Light-filled kitchen-dining extension finished to a clean standard.',
        src: '/images/hero/Hero%20image%202.webp',
        alt: 'Completed rear kitchen extension interior',
        objectPosition: 'center center',
      },
    ],
  },
];
