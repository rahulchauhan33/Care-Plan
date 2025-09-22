import React from 'react';
import { View, NavigateFunction } from '../../types';
import { HomeIcon, FileTextIcon, MessageSquareIcon, BarChart2Icon, RssIcon } from '../Icons';

interface BottomNavProps {
    navigate: NavigateFunction;
    currentView: View;
}

const navItems = [
    { view: View.HOME, label: 'Home', icon: HomeIcon },
    { view: View.CARE_PLANS_HOME, label: 'My Plans', icon: FileTextIcon },
    { view: View.AI_COACH, label: 'AI Coach', icon: MessageSquareIcon },
    { view: View.STATS, label: 'Stats', icon: BarChart2Icon },
    { view: View.FEED, label: 'Feed', icon: RssIcon },
];

const BottomNav: React.FC<BottomNavProps> = ({ navigate, currentView }) => {
    return (
        <div className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-white/80 backdrop-blur-sm border-t border-gray-200 shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.05)]">
            <div className="flex justify-around items-center h-20">
                {navItems.map((item) => {
                    const isActive = item.view === currentView;
                    return (
                        <button
                            key={item.label}
                            onClick={() => navigate(item.view, null, { replace: true })}
                            className={`flex flex-col items-center justify-center w-full transition-all duration-300 ease-in-out ${isActive ? 'text-primary' : 'text-gray-400'}`}
                        >
                            <item.icon className="w-6 h-6 mb-1" />
                            <span className="text-xs font-medium">{item.label}</span>
                            {isActive && (
                                <div className="mt-1 h-1 w-6 bg-primary rounded-full transition-all duration-300"></div>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default BottomNav;