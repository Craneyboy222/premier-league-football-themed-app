import React from 'react';

interface ReviewProps {
  rating: number;
  text: string;
  author: string;
}

const Review: React.FC<ReviewProps> = ({ rating, text, author }) => {
  return (
    <div className="bg-gray-100 p-4 rounded-lg">
      <div className="flex items-center">
        <div className="flex items-center mr-2">
          {Array.from({ length: 5 }, (_, index) => (
            <span key={index} className={index < rating ? 'text-yellow-500' : 'text-gray-300'}>
              &#9733;
            </span>
          ))}
        </div>
        <span className="text-sm text-gray-600">by {author}</span>
      </div>
      <p className="mt-2 text-gray-800">{text}</p>
    </div>
  );
};

export default Review;
