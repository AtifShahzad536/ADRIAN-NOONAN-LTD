import hero3 from '../assets/images/hero/hero-3-period-interior.jpg';
import hero4 from '../assets/images/hero/hero-4-craftsman-painting.jpg';
import hero5 from '../assets/images/hero/hero-5-traditional-exterior.jpg';

import svcRefurbishment from '../assets/images/services/service-refurbishment.jpg';
import svcExtensions from '../assets/images/services/service-extensions.jpg';
import svcPlasteringRoller from '../assets/images/services/service-plastering.jpg';
import svcBrickClean from '../assets/images/services/brick-repointing-clean.jpg';
import svcRoofingCarpentry from '../assets/images/services/service-roofing-carpentry.jpg';

import whyTownhouse from '../assets/images/why/why-townhouse.jpg';

import gallery2 from '../assets/images/gallery/gallery-2-repointing.jpg';
import gallery4 from '../assets/images/gallery/gallery-4-front-door-windows.jpg';
import gallery5 from '../assets/images/gallery/gallery-5-interior-redecoration.jpg';
import gallery6 from '../assets/images/gallery/gallery-6-carpentry-joinery.jpg';

import aboutCraftsmanship from '../assets/images/about/about-craftsmanship.jpg';

export interface ImageAsset {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: string;
}

export const HERO_IMAGES: ImageAsset[] = [
  {
    src: '/images/hero/Hero%20image%201.webp',
    alt: 'Traditional London Victorian red-brick terraced house exterior with bay window and timber front door',
    caption: 'Victorian Terrace Exteriors',
    objectPosition: 'center center',
  },
  {
    src: '/images/hero/Hero%20image%202.webp',
    alt: 'Bright rear kitchen and dining extension with skylight and garden doors',
    caption: 'Bespoke Rear Extensions',
    objectPosition: 'center center',
  },
  {
    src: '/images/hero/Hero%20image%203.webp',
    alt: 'Craftsman painting and finishing a period reception room with sash windows and fireplace',
    caption: 'Period Interior Finishing',
    objectPosition: 'center center',
  },
  {
    src: '/images/hero/Hero%20image%204.webp',
    alt: 'Roofer repairing slate roof tiles and guttering on a North London Victorian terrace',
    caption: 'Slate Roof Repairs',
    objectPosition: 'center center',
  },
];

// Used by 3 large Service Groups & 6 Trade Panels (all distinct, zero sky-heavy crops)
export const SERVICE_IMAGES: Record<string, ImageAsset> = {
  // Group 1: Repair and Restore
  groupBrickwork: {
    src: gallery2,
    alt: 'Close-up of traditional red brickwork and breathable mortar joints',
    objectPosition: 'center center',
  },
  // Group 2: Refurbish
  groupRefurbishment: {
    src: svcRefurbishment,
    alt: 'Refurbished living room with natural light, fireplace and timber-framed glazing',
    objectPosition: 'center center',
  },
  // Group 3: Extend and Convert
  groupExtensions: {
    src: '/images/hero/Hero%20image%202.webp',
    alt: 'Bright rear kitchen and dining extension with skylight and sliding doors',
    objectPosition: 'center center',
  },

  // Trade Panel 01: Property Refurbishment (distinct from Group 2 & Projects)
  refurbishment: {
    src: gallery5,
    alt: 'Refurbished period living room with wood panelling and marble fireplace',
    objectPosition: 'center center',
  },
  // Trade Panel 02: Extensions & Garage Conversions
  extensions: {
    src: svcExtensions,
    alt: 'Open-plan kitchen refurbishment with oak joinery and island',
    objectPosition: 'center center',
  },
  // Trade Panel 03: Exterior Repairs & Repointing (zero sky)
  bricklaying: {
    src: svcBrickClean,
    alt: 'Traditional London brick wall facade and mortar joints in warm sunlight',
    objectPosition: 'center center',
  },
  // Trade Panel 04: Plastering (craftsman on scaffolding finishing wall/ceiling)
  plastering: {
    src: hero4,
    alt: 'Craftsman on scaffolding preparing and smoothing interior plaster wall and ceiling',
    objectPosition: 'center 35%',
  },
  // Trade Panel 05: Painting & Decorating (decorator with roller and tray)
  decorating: {
    src: svcPlasteringRoller,
    alt: 'Decorator using a paint roller and tray inside a refurbished room',
    objectPosition: 'center 35%',
  },
  // Trade Panel 06: Roofing, Guttering & Carpentry
  roofingCarpentry: {
    src: '/images/hero/Hero%20image%204.webp',
    alt: 'Roofer repairing slate roof tiles and guttering on a Victorian London terrace',
    objectPosition: 'center 40%',
  },
};

export const INTRO_IMAGE: ImageAsset = {
  src: whyTownhouse,
  alt: 'Traditional London brick terraced houses with classic facades and wrought-iron balconies',
  objectPosition: 'center 62%',
};

export const WHY_CHOOSE_IMAGE: ImageAsset = {
  src: whyTownhouse,
  alt: 'London period townhouses with classic brick facades and wrought-iron balconies',
  objectPosition: 'center 62%',
};

export const GALLERY_IMAGES: Record<string, ImageAsset> = {
  victorianExterior: {
    src: hero5,
    alt: 'Traditional London townhouse exterior with classic brickwork and window proportions',
    objectPosition: 'center 62%',
  },
  repointing: {
    src: gallery2,
    alt: 'Close-up of traditional red brick wall and lime mortar joints',
    objectPosition: 'center center',
  },
  roofGuttering: {
    src: svcRoofingCarpentry,
    alt: 'Traditional pitched slate roof tiles and ridge weatherproofing',
    objectPosition: 'center center',
  },
  frontDoorWindows: {
    src: gallery4,
    alt: 'Traditional white-painted London timber sash window detail',
    objectPosition: 'center center',
  },
  interiorRedecoration: {
    src: hero3,
    alt: 'Refurbished reception room with coffered ceiling, fireplace and tall windows',
    objectPosition: 'center center',
  },
  carpentryJoinery: {
    src: gallery6,
    alt: 'Traditional woodworking hand planes and joinery tools on a timber bench',
    objectPosition: 'center center',
  },
};

export const ABOUT_IMAGE: ImageAsset = {
  src: aboutCraftsmanship,
  alt: 'Craftsman shaping timber by hand on a traditional workshop bench',
  objectPosition: 'center center',
};
