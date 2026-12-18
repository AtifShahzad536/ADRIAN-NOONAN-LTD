import { GALLERY_IMAGES, type ImageAsset } from './images';

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  caption: string;
  image: ImageAsset;
  layout: 'large' | 'small' | 'equal';
}

export const WORK_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'period-exteriors',
    category: 'Period Exteriors',
    title: 'Victorian & Georgian facades',
    caption: 'Sympathetic exterior restoration, masonry upkeep and sash window care.',
    image: GALLERY_IMAGES.victorianExterior,
    layout: 'large',
  },
  {
    id: 'weatherproofing',
    category: 'Weatherproofing',
    title: 'Roofing & guttering',
    caption: 'Slate roof maintenance, flashing and rainwater goods.',
    image: GALLERY_IMAGES.roofGuttering,
    layout: 'small',
  },
  {
    id: 'interiors',
    category: 'Interiors',
    title: 'Kitchens & living spaces',
    caption: 'Refurbished rooms, joinery and calm decorative finishes.',
    image: GALLERY_IMAGES.interiorRedecoration,
    layout: 'small',
  },
  {
    id: 'carpentry',
    category: 'Carpentry',
    title: 'Carpentry & joinery',
    caption: 'Bespoke woodwork, door hanging and timber repairs.',
    image: GALLERY_IMAGES.carpentryJoinery,
    layout: 'equal',
  },
  {
    id: 'repointing',
    category: 'Repointing',
    title: 'Brickwork & lime mortar',
    caption: 'Breathable repointing and matching brick replacement.',
    image: GALLERY_IMAGES.repointing,
    layout: 'equal',
  },
  {
    id: 'sash-windows',
    category: 'Timber & Windows',
    title: 'Sash windows & doors',
    caption: 'Repairing, draught-proofing and painting traditional timber joinery.',
    image: GALLERY_IMAGES.frontDoorWindows,
    layout: 'equal',
  },
];
