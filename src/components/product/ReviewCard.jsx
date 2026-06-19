import React from 'react';
import { Star } from 'lucide-react';

const ReviewCard = ({ review }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm mb-4">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <img 
            src={review.avatar} 
            alt={review.name} 
            className="w-12 h-12 rounded-full object-cover bg-gray-100 dark:bg-gray-700"
          />
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white">{review.name}</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">{review.date}</p>
          </div>
        </div>
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              size={16} 
              className={i < review.rating ? 'fill-orange-400 text-orange-400' : 'fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700'} 
            />
          ))}
        </div>
      </div>
      <p className="text-gray-700 dark:text-gray-300">
        "{review.comment}"
      </p>
    </div>
  );
};

export default ReviewCard;
