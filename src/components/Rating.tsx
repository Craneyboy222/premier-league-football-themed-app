import React from 'react';
import { FaStar } from 'react-icons/fa';

interface RatingProps {
  rating: number;
  outOf: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ rating, outOf, onRate }) => {
  return (
    <div className="flex">
      {[...Array(outOf)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <FaStar
            key={index}
            size={24}
            className={`cursor-pointer ${ratingValue <= rating ? 'text-yellow-500' : 'text-gray-400'}`}
            onClick={() => onRate(ratingValue)}
            role="button"
            aria-label={`Rate ${ratingValue} stars`}
          />
        );
      })}
    </div>
  );
};

export default Rating;
