import React, { useState } from 'react';
import { NavigateFunction, FeedItem as FeedItemType } from '../../types';
import { FEED_ITEMS } from '../../constants';
import BackButton from '../common/BackButton';

interface FeedPageProps {
  navigate: NavigateFunction;
}

const FeedPage: React.FC<FeedPageProps> = ({ navigate }) => {
    const [selectedItem, setSelectedItem] = useState<FeedItemType | null>(null);

    if (selectedItem) {
        return <FeedItemDetail item={selectedItem} onBack={() => setSelectedItem(null)} />;
    }

    return (
        <div className="p-6 bg-gray-50">
            <h1 className="text-3xl font-bold mb-6">Wellness Feed</h1>
            <div className="space-y-6">
                {FEED_ITEMS.map(item => (
                    <FeedItemCard key={item.id} item={item} onSelect={() => setSelectedItem(item)} />
                ))}
            </div>
        </div>
    );
};

const FeedItemCard: React.FC<{ item: FeedItemType; onSelect: () => void; }> = ({ item, onSelect }) => {
    return (
        <div 
            onClick={onSelect} 
            className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 active:scale-95 cursor-pointer"
            role="button"
            tabIndex={0}
        >
            <img src={item.imageUrl} alt={item.title} className="w-full h-48 object-cover" />
            <div className="p-5">
                <p className="text-xs text-primary font-semibold uppercase tracking-wide">{item.category}</p>
                <h2 className="text-xl font-bold mt-1 text-gray-900">{item.title}</h2>
                <p className="text-gray-600 mt-2 text-sm">{item.shortDescription}</p>
                <p className="mt-4 text-primary font-semibold text-sm">Read More →</p>
            </div>
        </div>
    );
};

const FeedItemDetail: React.FC<{ item: FeedItemType; onBack: () => void; }> = ({ item, onBack }) => {
    return (
        <div className="bg-white min-h-screen">
             <div className="relative">
                <img src={item.imageUrl} alt={item.title} className="w-full h-64 object-cover" />
                 <div className="absolute top-4 left-4">
                    <BackButton onClick={onBack} />
                </div>
             </div>
             <div className="p-6">
                <p className="text-sm text-primary font-semibold uppercase tracking-wide">{item.category}</p>
                <h1 className="text-3xl font-bold mt-2 text-gray-900">{item.title}</h1>
                <div className="border-t my-4"></div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{item.fullContent}</p>
             </div>
        </div>
    );
};


export default FeedPage;