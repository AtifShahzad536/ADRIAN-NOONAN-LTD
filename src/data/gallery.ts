import hero5 from '../assets/images/hero/hero-5-traditional-exterior.jpg';
import svcRoofing from '../assets/images/services/service-roofing-carpentry.jpg';
import svcPlastering from '../assets/images/services/service-plastering.jpg';
import gallery2 from '../assets/images/gallery/gallery-2-repointing.jpg';
import gallery5 from '../assets/images/gallery/gallery-5-interior-redecoration.jpg';
import gallery6 from '../assets/images/gallery/gallery-6-carpentry-joinery.jpg';
import type { ImageAsset } from './images';

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  caption: string;
  image: ImageAsset;
  layout: 'large' | 'small' | 'equal';
}

export const WORK_GALLERY_DISCLAIMER =
  'Representative imagery is shown for illustration. Real project photography will be added to the live website.';

export const WORK_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'period-exteriors',
    category: 'Period Exteriors',
    title: 'Victorian & Georgian facades',
    caption: 'Sympathetic exterior restoration, masonry upkeep and sash window care.',
    image: {
      src: hero5,
      alt: 'Traditional London brick townhouse exterior with classic windows and facade detailing',
      objectPosition: 'center center',
    },
    layout: 'large',
  },
  {
    id: 'weatherproofing',
    category: 'Weatherproofing',
    title: 'Roofing & guttering',
    caption: 'Slate roof maintenance, flashing and rainwater goods.',
    image: {
      src: svcRoofing,
      alt: 'Traditional pitched slate roof tiles and ridge weatherproofing detail',
      objectPosition: 'center center',
    },
    layout: 'small',
  },
  {
    id: 'interiors',
    category: 'Interiors',
    title: 'Period living spaces',
    caption: 'Refurbished rooms, panelling and calm decorative finishes.',
    image: {
      src: gallery5,
      alt: 'Finished period living room with fireplace, wall panelling and natural light',
      objectPosition: 'center center',
    },
    layout: 'small',
  },
  {
    id: 'carpentry',
    category: 'Carpentry',
    title: 'Carpentry & joinery',
    caption: 'Bespoke woodwork, door hanging and timber repairs.',
    image: {
      src: gallery6,
      alt: 'Traditional woodworking hand planes and joinery tools on a timber bench',
      objectPosition: 'center center',
    },
    layout: 'equal',
  },
  {
    id: 'repointing',
    category: 'Repointing',
    title: 'Brickwork & lime mortar',
    caption: 'Breathable repointing and matching brick replacement.',
    image: {
      src: gallery2,
      alt: 'Close-up of traditional red brick wall and lime mortar joints',
      objectPosition: 'center center',
    },
    layout: 'equal',
  },
  {
    id: 'plastering',
    category: 'Plastering',
    title: 'Wall preparation & finishes',
    caption: 'Smooth plaster skimming and sound interior surfaces.',
    image: {
      src: svcPlastering,
      alt: 'Craftsman preparing and finishing an interior wall surface',
      objectPosition: 'center 35%',
    },
    layout: 'equal',
  },
];
