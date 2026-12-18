import React from 'react';
import './ImageFrame.css';

interface ImageFrameProps {
  src: string;
  alt: string;
  objectPosition?: string;
  aspectRatio?: string;
  eager?: boolean;
  className?: string;
}

export const ImageFrame: React.FC<ImageFrameProps> = ({
  src,
  alt,
  objectPosition = 'center center',
  aspectRatio = '4 / 3',
  eager = false,
  className = '',
}) => {
  return (
    <div className={`image-frame frame ${className}`} style={{ aspectRatio }}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={{ objectPosition }}
      />
    </div>
  );
};
