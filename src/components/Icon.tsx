import React from 'react';
import { FaRegSmile } from 'react-icons/fa';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

const Icon: React.FC<IconProps> = ({ name, size = 24, color = 'black' }) => {
  const icons = {
    smile: FaRegSmile,
  };

  const IconComponent = icons[name];
  return IconComponent ? <IconComponent size={size} color={color} /> : null;
};

export default Icon;
