import React from 'react';
import { ChevronLeftIcon } from '../Icons';

interface BackButtonProps {
    onClick: () => void;
    className?: string;
}

const BackButton: React.FC<BackButtonProps> = ({ onClick, className = '' }) => {
    return (
        <button 
            onClick={onClick} 
            className={`bg-white/80 rounded-full p-2 shadow-md hover:bg-white transition-colors ${className}`}
            aria-label="Go back"
        >
            <ChevronLeftIcon className="h-6 w-6 text-gray-700" />
        </button>
    );
};

export default BackButton;
