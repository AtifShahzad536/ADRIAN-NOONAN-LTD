import { SERVICE_IMAGES, type ImageAsset } from './images';

export interface ServiceGroup {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: string[];
  moreDetail: string;
  image: ImageAsset;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  includedWork: [string, string];
  image: ImageAsset;
  featured?: boolean;
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'repair-and-restore',
    eyebrow: '01 / Exterior & Fabric',
    title: 'Repair and Restore',
    description:
      'Protecting the fabric of Victorian terraces and period homes with breathable materials and careful, weather-tight repairs.',
    items: [
      'Bricklaying & damaged brick replacement',
      'Lime mortar repointing & exterior repairs',
      'Roof repairs & guttering replacement',
      'Timber window & front door repair',
    ],
    moreDetail:
      'Older North London brickwork and roofs require sympathetic maintenance—matching mortar mixes, replacing spalled bricks cleanly, and keeping rainwater goods and timber joinery sound.',
    image: SERVICE_IMAGES.groupBrickwork,
  },
  {
    id: 'refurbish',
    eyebrow: '02 / Complete Interiors',
    title: 'Refurbish',
    description:
      'Sympathetic full-home and room-by-room refurbishment, bringing together plastering, carpentry and crisp decorative finishes.',
    items: [
      'Full property refurbishment',
      'Plastering, skimming & ceiling repairs',
      'Interior & exterior painting and decorating',
      'Internal carpentry & bespoke joinery',
    ],
    moreDetail:
      'Every refurbishment is coordinated personally by Adrian—preparing walls properly, retaining period architectural details and leaving rooms clean and ready to live in.',
    image: SERVICE_IMAGES.groupRefurbishment,
  },
  {
    id: 'extend-and-convert',
    eyebrow: '03 / Space & Structure',
    title: 'Extend and Convert',
    description:
      'Well-proportioned extensions and practical garage conversions built to sit naturally alongside existing period brickwork.',
    items: [
      'Single-storey rear & side extensions',
      'Garage conversions to living space',
      'Matching masonry & roof tie-ins',
      'First-fix & second-fix completion',
    ],
    moreDetail:
      'We manage structural alterations, brickwork tie-ins and internal finishing with a small, reliable team so the new space feels integrated with the rest of your home.',
    image: SERVICE_IMAGES.groupExtensions,
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'property-refurbishment',
    number: '01',
    title: 'Property Refurbishment',
    shortDescription:
      'Complete interior and exterior refurbishment for Victorian terraces and North London period homes.',
    includedWork: ['Full house & flat updates', 'Period feature care'],
    image: SERVICE_IMAGES.refurbishment,
    featured: true,
  },
  {
    id: 'extensions-garage-conversions',
    number: '02',
    title: 'Extensions & Garage Conversions',
    shortDescription:
      'Thoughtfully built rear and side extensions and practical garage conversions.',
    includedWork: ['Rear & side extensions', 'Garage conversions'],
    image: SERVICE_IMAGES.extensions,
  },
  {
    id: 'exterior-repairs-bricklaying-repointing',
    number: '03',
    title: 'Exterior Repairs & Repointing',
    shortDescription:
      'Bricklaying, garden walls and breathable lime mortar repointing for older facades.',
    includedWork: ['Lime mortar repointing', 'Brick & lintel repairs'],
    image: SERVICE_IMAGES.bricklaying,
  },
  {
    id: 'plastering',
    number: '04',
    title: 'Plastering',
    shortDescription:
      'Crisp wall and ceiling finishes, skimming and careful period plaster repairs.',
    includedWork: ['Skimming & bonding', 'Ceiling & wall repairs'],
    image: SERVICE_IMAGES.plastering,
  },
  {
    id: 'painting-decorating',
    number: '05',
    title: 'Painting & Decorating',
    shortDescription:
      'Thorough preparation and durable finishes for interiors, woodwork and masonry.',
    includedWork: ['Interior rooms & hallways', 'Exterior masonry & doors'],
    image: SERVICE_IMAGES.decorating,
  },
  {
    id: 'roofing-guttering-carpentry',
    number: '06',
    title: 'Roofing, Guttering & Carpentry',
    shortDescription:
      'Roof and gutter repairs alongside carpentry, joinery, timber windows and doors.',
    includedWork: ['Roof & guttering repairs', 'Timber windows & doors'],
    image: SERVICE_IMAGES.roofingCarpentry,
  },
];
