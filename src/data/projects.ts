import hero1 from '../assets/images/hero/hero-1-victorian-terrace.jpg';
import hero2 from '../assets/images/hero/hero-2-brickwork.jpg';
import hero3 from '../assets/images/hero/hero-3-period-interior.jpg';
import hero4 from '../assets/images/hero/hero-4-craftsman-painting.jpg';
import hero5 from '../assets/images/hero/hero-5-traditional-exterior.jpg';
import svcRefurbishment from '../assets/images/services/service-refurbishment.jpg';
import svcExtensions from '../assets/images/services/service-extensions.jpg';
import svcBricklaying from '../assets/images/services/service-bricklaying.jpg';
import svcPlastering from '../assets/images/services/service-plastering.jpg';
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

export const PROJECTS_DISCLAIMER =
  'Representative photography and service examples are shown for illustration. Adrian Noonan Ltd real project photography will be added to the live website.';

export const HOUSE_PROJECTS: HouseProject[] = [
  {
    id: 'full-refurbishment',
    label: 'Full Refurbishment',
    title: 'Victorian Terrace Whole-House Refurbishment',
    area: 'Kentish Town NW5 (Example)',
    workDone:
      'Coordinated strip-out, structural repairs, plastering, internal carpentry, timber window restoration and full interior redecoration overseen personally by Adrian.',
    servicesUsed: ['Property Refurbishment', 'Plastering', 'Carpentry & Joinery', 'Decorating'],
    image: svcRefurbishment,
    imageAlt: 'Refurbished Victorian living space with fireplace and natural light',
    hotspot: { x: 50, y: 48 },
    stages: [
      {
        stage: 'Before',
        caption: 'Initial assessment of existing Victorian layout, walls and timber detailing.',
        src: hero5,
        alt: 'Traditional London property exterior prior to refurbishment',
      },
      {
        stage: 'During',
        caption: 'Careful wall preparation, plastering and joinery work across main rooms.',
        src: gallery6,
        alt: 'Joinery and carpentry preparation on site',
      },
      {
        stage: 'After',
        caption: 'Clean, finished period living room ready for occupation.',
        src: hero3,
        alt: 'Finished period living room with marble fireplace and sash windows',
      },
    ],
  },
  {
    id: 'roof-guttering',
    label: 'Roof and Guttering',
    title: 'Slate Roof, Flashing & Rainwater Goods Renewal',
    area: 'Highgate / Kentish Town (Example)',
    workDone:
      'Replacing slipped slates, renewing lead flashings around chimney stacks and fitting new cast-style guttering and downpipes to keep period masonry dry.',
    servicesUsed: ['Roof Repairs', 'Guttering Replacement', 'Exterior Repairs'],
    image: svcRoofing,
    imageAlt: 'Traditional pitched slate roof tiles and ridge detailing',
    hotspot: { x: 46, y: 18 },
    stages: [
      {
        stage: 'Before',
        caption: 'Inspection of weathered roof tiles, valleys and rainwater run-off.',
        src: hero2,
        alt: 'London brick chimneys and roofline',
      },
      {
        stage: 'During',
        caption: 'Replacing damaged slates, mortar fillets and gutter brackets.',
        src: svcRoofing,
        alt: 'Slate roof surface and ridge repair',
      },
      {
        stage: 'After',
        caption: 'Weather-tight roofline protecting the upper-storey brickwork.',
        src: hero1,
        alt: 'Traditional Victorian terraced roofs along a North London street',
      },
    ],
  },
  {
    id: 'exterior-repointing',
    label: 'Exterior Repointing',
    title: 'Lime Mortar Repointing & Brick Facade Care',
    area: 'Camden / Dartmouth Park (Example)',
    workDone:
      'Raking out failed cement mortar, replacing spalled London stock bricks and repointing elevations in breathable lime mortar to prevent trapped damp.',
    servicesUsed: ['Repointing (Lime Mortar)', 'Bricklaying', 'Exterior Repairs'],
    image: svcBricklaying,
    imageAlt: 'Traditional weathered red brickwork and mortar joints',
    hotspot: { x: 30, y: 54 },
    stages: [
      {
        stage: 'Before',
        caption: 'Weathered mortar joints and damaged face bricks assessed on elevation.',
        src: gallery2,
        alt: 'Close-up of weathered red brick wall',
      },
      {
        stage: 'During',
        caption: 'Careful raking out and brick-for-brick replacement with lime mortar.',
        src: svcBricklaying,
        alt: 'Brickwork and mortar joint detail',
      },
      {
        stage: 'After',
        caption: 'Tidy, breathable brick facade restored in keeping with neighbouring terraces.',
        src: hero2,
        alt: 'Restored London red brick residential facade',
      },
    ],
  },
  {
    id: 'plastering-painting',
    label: 'Plastering and Painting',
    title: 'Interior Plaster Skimming & Period Decorating',
    area: 'Tufnell Park / Hampstead (Example)',
    workDone:
      'Repairing cracked lath-and-plaster sections, full-room skimming, sanding woodwork and applying durable matte and eggshell finishes across hallways and reception rooms.',
    servicesUsed: ['Plastering', 'Painting & Decorating', 'Timber Window Repair'],
    image: hero4,
    imageAlt: 'Craftsman painting an interior wall with roller',
    hotspot: { x: 54, y: 34 },
    stages: [
      {
        stage: 'Before',
        caption: 'Protecting floors and preparing worn walls, ceilings and cornices.',
        src: svcPlastering,
        alt: 'Interior wall preparation prior to decorating',
      },
      {
        stage: 'During',
        caption: 'Skimming plaster surfaces and cutting in crisp wall and woodwork coats.',
        src: hero4,
        alt: 'Craftsman rolling fresh paint onto an interior wall',
      },
      {
        stage: 'After',
        caption: 'Calm, even interior walls and freshly painted period panelling.',
        src: gallery5,
        alt: 'Newly decorated period living room interior',
      },
    ],
  },
  {
    id: 'rear-extension',
    label: 'Rear Extension',
    title: 'Single-Storey Rear Extension & Kitchen Fit-Out',
    area: 'Kentish Town NW5 (Example)',
    workDone:
      'Building a bright rear extension with matching London brickwork, structural steelwork, roof glazing and complete internal plastering, carpentry and decorating.',
    servicesUsed: ['Extensions', 'Bricklaying', 'Plastering', 'Carpentry & Joinery'],
    image: svcExtensions,
    imageAlt: 'Bright refurbished kitchen and rear extension interior',
    hotspot: { x: 76, y: 74 },
    stages: [
      {
        stage: 'Before',
        caption: 'Assessing rear elevation access, drainage and brick tie-in lines.',
        src: hero5,
        alt: 'Period London property rear and exterior context',
      },
      {
        stage: 'During',
        caption: 'Brickwork shell, roofing tie-in, first-fix joinery and plastering.',
        src: gallery6,
        alt: 'Carpentry and joinery bench work during build',
      },
      {
        stage: 'After',
        caption: 'Light-filled kitchen-dining extension finished to a clean standard.',
        src: svcExtensions,
        alt: 'Completed rear kitchen extension interior',
      },
    ],
  },
];
