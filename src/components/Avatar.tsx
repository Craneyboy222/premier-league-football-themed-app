import React from 'react';
import PropTypes from 'prop-types';

interface AvatarProps {
  src: string;
  alt: string;
  size?: string;
}

const Avatar: React.FC<AvatarProps> = ({ src, alt, size = 'h-10 w-10' }) => {
  return (
    <img
      className={`inline-block rounded-full ${size}`}
      src={src}
      alt={alt}
      aria-hidden="true"
    />
  );
};

Avatar.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  size: PropTypes.string,
};

export default Avatar;