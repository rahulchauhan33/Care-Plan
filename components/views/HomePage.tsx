
import React, { useState } from 'react';
import { User, NavigateFunction, View, Category } from '../../types';
import { CARE_PLANS, CATEGORIES_ORDER } from '../../constants';
import CarePlanCard from '../common/CarePlanCard';
import ProgressRing from '../common/ProgressRing';
import { WalletIcon } from '../Icons';

interface HomePageProps {
  navigate: NavigateFunction;
  user: User;
}

const Header: React.FC<{ user: User }> = ({ user }) => (
    <div className="p-6 bg-white/80 backdrop-blur-sm sticky top-0 z-10 flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold text-gray-800">Hi {user.name}</h1>
            <p className="text-gray-500">Let's make today a healthy day.</p>
        </div>
        <div className="flex items-center gap-2 bg-primary-light text-primary font-bold px-3 py-2 rounded-full text-sm">
            <WalletIcon className="w-5 h-5" />
            <span>₹{user.walletBalance.toLocaleString()}</span>
        </div>
    </div>
);

const HomePage: React.FC<HomePageProps> = ({ navigate, user }) => {
    const activePlan = CARE_PLANS.find(plan => user.subscribedPlanIds.includes(plan.id));
    const featuredPlans = CARE_PLANS.filter(plan => !user.subscribedPlanIds.includes(plan.id)).slice(0, 4);
    const [activeCategory, setActiveCategory] = useState<Category>(Category.PREMIUM);

    const handleResumePlan = () => {
        if(activePlan) {
            navigate(View.INDIVIDUAL_PLAN, { planId: activePlan.id });
        }
    };
    
    return (
        <div className="min-h-screen bg-gray-50">
            <Header user={user} />

            <div className="p-6 space-y-8">
                {/* Hero Banner */}
                <div className="relative rounded-xl overflow-hidden shadow-lg">
                    <img src="https://picsum.photos/seed/lifestyle/800/400" alt="Healthy lifestyle" className="w-full h-48 object-cover"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                        <h2 className="text-xl font-bold">Your Journey to Wellness</h2>
                        <p className="text-sm">Discover plans tailored for you.</p>
                    </div>
                </div>

                {/* Active Care Plan */}
                {activePlan && (
                    <div className="bg-white p-5 rounded-xl shadow-md flex items-center space-x-4">
                        <ProgressRing percentage={35} size={70} strokeWidth={8} />
                        <div className="flex-grow">
                            <p className="text-sm text-gray-500">Active Plan</p>
                            <h3 className="font-bold text-lg">{activePlan.title}</h3>
                            <p className="text-sm text-gray-600">Day 5 of 21</p>
                        </div>
                        <button 
                            onClick={handleResumePlan} 
                            className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors active:scale-95"
                        >
                            Resume
                        </button>
                    </div>
                )}
                
                {/* Non-Active Featured Plans */}
                <div>
                    <h3 className="text-xl font-bold mb-4">Featured For You</h3>
                    <div className="flex overflow-x-auto space-x-4 pb-4 no-scrollbar">
                        {featuredPlans.map(plan => (
                            <CarePlanCard key={plan.id} plan={plan} navigate={navigate} />
                        ))}
                    </div>
                </div>

                {/* Categories */}
                <div>
                    <h3 className="text-xl font-bold mb-4">Categories</h3>
                    <div className="flex overflow-x-auto space-x-3 pb-2 no-scrollbar">
                        {CATEGORIES_ORDER.map(category => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 whitespace-nowrap ${
                                    activeCategory === category ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-600'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
                 {/* Plans in Category */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {CARE_PLANS.filter(p => p.category === activeCategory).slice(0, 2).map(plan => (
                        <CarePlanCard key={plan.id} plan={plan} navigate={navigate} size="large" />
                    ))}
                 </div>
            </div>
            
             {/* Sticky CTA */}
            <div className="sticky bottom-24 p-4 z-10">
                 <button 
                    onClick={() => navigate(View.CARE_PLANS_HOME)} 
                    className="w-full bg-primary text-white font-bold py-4 px-6 rounded-xl shadow-lg text-lg hover:bg-orange-600 transition-all duration-300 active:scale-95 transform hover:-translate-y-1"
                >
                    Browse Care Plans
                </button>
            </div>
        </div>
    );
};

export default HomePage;
