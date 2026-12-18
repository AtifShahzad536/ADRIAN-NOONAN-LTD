import hero2 from '../assets/images/hero/hero-2-brickwork.jpg';
import hero3 from '../assets/images/hero/hero-3-period-interior.jpg';
import hero4 from '../assets/images/hero/hero-4-craftsman-painting.jpg';
import hero5 from '../assets/images/hero/hero-5-traditional-exterior.jpg';

import svcExtensions from '../assets/images/services/service-extensions.jpg';
import svcRoofingCarpentry from '../assets/images/services/service-roofing-carpentry.jpg';

import whyTownhouse from '../assets/images/why/why-townhouse.jpg';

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

export const SERVICE_IMAGES: Record<string, ImageAsset> = {
  refurbishment: {
    src: gallery5,
    alt: 'Refurbished period living room with wall panelling, fireplace and crisp finishes',
    objectPosition: 'center center',
  },
  extensions: {
    src: '/images/hero/Hero%20image%202.webp',
    alt: 'Bright rear kitchen and dining extension with skylight and sliding doors',
    objectPosition: 'center center',
  },
  bricklaying: {
    src: hero2,
    alt: 'Traditional London red brick residential facade and chimney masonry',
    objectPosition: 'center 40%',
  },
  plastering: {
    src: hero4,
    alt: 'Craftsman preparing and finishing smooth interior plaster walls',
    objectPosition: 'center 35%',
  },
  decorating: {
    src: '/images/hero/Hero%20image%203.webp',
    alt: 'Craftsman decorating a period reception room with sash windows and cornicing',
    objectPosition: 'center center',
  },
  roofingCarpentry: {
    src: '/images/hero/Hero%20image%204.webp',
    alt: 'Roofer repairing slate roof tiles and guttering on a Victorian London terrace',
    objectPosition: 'center center',
  },
};

export const INTRO_IMAGE: ImageAsset = {
  src: hero3,
  alt: 'Refurbished period living room featuring a marble fireplace and tall sash windows',
  objectPosition: 'center center',
};

export const WHY_CHOOSE_IMAGE: ImageAsset = {
  src: whyTownhouse,
  alt: 'London period townhouses with classic brick facades and wrought-iron balconies',
  objectPosition: 'center center',
};

export const GALLERY_IMAGES: Record<string, ImageAsset> = {
  victorianExterior: {
    src: hero5,
    alt: 'Traditional London townhouse exterior with classic brickwork and window proportions',
    objectPosition: 'center center',
  },
  repointing: {
    src: hero2,
    alt: 'Traditional London red brickwork and chimney mortar detailing',
    objectPosition: 'center 40%',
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
    src: svcExtensions,
    alt: 'Refurbished interior kitchen and dining space with bespoke timber joinery',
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
