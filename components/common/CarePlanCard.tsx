
import React from 'react';
import { CarePlan, NavigateFunction, View } from '../../types';
import { StarIcon } from '../Icons';

interface CarePlanCardProps {
  plan: CarePlan;
  navigate: NavigateFunction;
  size?: 'small' | 'medium' | 'large';
}

const CarePlanCard: React.FC<CarePlanCardProps> = ({ plan, navigate, size = 'medium' }) => {
  const handleViewPlan = () => {
    navigate(View.INDIVIDUAL_PLAN, { planId: plan.id });
  };
  
  const sizeClasses = {
      small: { container: 'w-48', image: 'h-24', text: 'text-sm' },
      medium: { container: 'w-64', image: 'h-32', text: 'text-base' },
      large: { container: 'w-full', image: 'h-40', text: 'text-lg' },
  };

  const currentSize = sizeClasses[size];

  return (
    <div 
        className={`bg-white rounded-xl shadow-md overflow-hidden flex-shrink-0 ${currentSize.container} transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 active:scale-95`}
        onClick={handleViewPlan}
        role="button"
        tabIndex={0}
    >
      <img className={`w-full object-cover ${currentSize.image}`} src={plan.imageUrl} alt={plan.title} />
      <div className="p-4">
        <div className="uppercase tracking-wide text-xs text-primary font-semibold">{plan.category}</div>
        <p className={`mt-1 font-bold truncate ${currentSize.text}`}>{plan.title}</p>
        <p className="mt-1 text-gray-500 text-xs truncate">{plan.subtitle}</p>
        <div className="mt-2 flex items-center">
          <StarIcon className="w-4 h-4 text-yellow-400" />
          <span className="ml-1 text-sm text-gray-600 font-medium">{plan.rating}</span>
          <span className="ml-2 text-sm text-gray-400">({plan.reviews} reviews)</span>
        </div>
         <button className="mt-4 w-full bg-primary-light text-primary font-bold py-2 px-4 rounded-lg text-sm hover:bg-orange-200 transition-colors">
            View Plan
        </button>
      </div>
    </div>
  );
};

export default CarePlanCard;
