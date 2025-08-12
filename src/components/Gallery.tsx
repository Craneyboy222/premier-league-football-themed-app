import React from 'react';

interface GalleryProps {
  images: string[];
  onImageSelect: (image: string) => void;
}

const Gallery: React.FC<GalleryProps> = ({ images, onImageSelect }) => {
  return (
    <div className="gallery grid grid-cols-3 gap-4">
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`Gallery Image ${index + 1}`}
          className="cursor-pointer"
          onClick={() => onImageSelect(image)}
          role="button"
          aria-label={`Select Image ${index + 1}`}
        />
      ))}
    </div>
  );
};

export default Gallery;
