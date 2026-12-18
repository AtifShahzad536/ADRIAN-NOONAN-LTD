import svcRefurbishment from '../assets/images/services/service-refurbishment.jpg';
import svcExtensions from '../assets/images/services/service-extensions.jpg';
import svcBricklaying from '../assets/images/services/service-bricklaying.jpg';
import svcPlastering from '../assets/images/services/service-plastering.jpg';
import svcDecorating from '../assets/images/services/service-decorating.jpg';
import svcRoofingCarpentry from '../assets/images/services/service-roofing-carpentry.jpg';

import whyTownhouse from '../assets/images/why/why-townhouse.jpg';

import gallery1 from '../assets/images/gallery/gallery-1-victorian-exterior.jpg';
import gallery2 from '../assets/images/gallery/gallery-2-repointing.jpg';
import gallery3 from '../assets/images/gallery/gallery-3-roof-guttering.jpg';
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
    src: svcRefurbishment,
    alt: 'Refurbished period living room with natural light, fireplace and traditional proportions',
    objectPosition: 'center center',
  },
  extensions: {
    src: svcExtensions,
    alt: 'Refurbished kitchen and living space with bespoke timber joinery and bright architectural layout',
    objectPosition: 'center center',
  },
  bricklaying: {
    src: svcBricklaying,
    alt: 'Close-up of traditional weathered red brickwork and mortar joints',
    objectPosition: 'center center',
  },
  plastering: {
    src: svcPlastering,
    alt: 'Smooth interior wall preparation and finishing during refurbishment work',
    objectPosition: 'center 35%',
  },
  decorating: {
    src: svcDecorating,
    alt: 'Interior painting and decorating tools prepared for crisp wall and woodwork finishes',
    objectPosition: 'center center',
  },
  roofingCarpentry: {
    src: svcRoofingCarpentry,
    alt: 'Traditional slate roof tiles and pitched roof detail',
    objectPosition: 'center center',
  },
};

export const WHY_CHOOSE_IMAGE: ImageAsset = {
  src: whyTownhouse,
  alt: 'London period townhouses with classic brick facades and wrought-iron balconies',
  objectPosition: 'center center',
};

export const GALLERY_IMAGES: Record<string, ImageAsset> = {
  victorianExterior: {
    src: gallery1,
    alt: 'Traditional London roofline and upper-storey masonry facade',
    objectPosition: 'center center',
  },
  repointing: {
    src: gallery2,
    alt: 'Detailed traditional brick wall and mortar joint masonry',
    objectPosition: 'center center',
  },
  roofGuttering: {
    src: gallery3,
    alt: 'Skilled craftsman carrying out detailed timber and structural repair work',
    objectPosition: 'center center',
  },
  frontDoorWindows: {
    src: gallery4,
    alt: 'Traditional white-painted London timber sash window detail',
    objectPosition: 'center center',
  },
  interiorRedecoration: {
    src: gallery5,
    alt: 'Calm, newly decorated period interior with wall panelling and fireplace',
    objectPosition: 'center center',
  },
  carpentryJoinery: {
    src: gallery6,
    alt: 'Traditional woodworking hand tools and planes on a joiner workbench',
    objectPosition: 'center center',
  },
};

export const ABOUT_IMAGE: ImageAsset = {
  src: aboutCraftsmanship,
  alt: 'Craftsman shaping timber by hand on a traditional workshop bench',
  objectPosition: 'center center',
};
