import React, { useState, useMemo } from 'react';
import { User, NavigateFunction, Category, CarePlan, View } from '../../types';
import { CARE_PLANS, CATEGORIES_ORDER, TESTIMONIALS } from '../../constants';
import CarePlanCard from '../common/CarePlanCard';
import ProgressRing from '../common/ProgressRing';
import { StarIcon, MessageSquareIcon, SearchIcon } from '../Icons';

type Tab = 'All Plans' | 'Subscribed';

const CarePlansHomePage: React.FC<{ navigate: NavigateFunction; user: User }> = ({ navigate, user }) => {
    const [activeTab, setActiveTab] = useState<Tab>('All Plans');
    const [searchQuery, setSearchQuery] = useState('');
    
    const subscribedPlans = useMemo(() => 
        CARE_PLANS.filter(plan => user.subscribedPlanIds.includes(plan.id)),
        [user.subscribedPlanIds]
    );

    const filteredSubscribedPlans = useMemo(() => {
        if (!searchQuery.trim()) return subscribedPlans;
        const lowercasedQuery = searchQuery.toLowerCase();
        return subscribedPlans.filter(plan =>
            plan.title.toLowerCase().includes(lowercasedQuery) ||
            plan.category.toLowerCase().includes(lowercasedQuery)
        );
    }, [subscribedPlans, searchQuery]);


    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="p-4 pt-6 sticky top-0 bg-gray-50/80 backdrop-blur-sm z-10 space-y-4">
                 <h2 className="text-2xl font-bold text-center mb-0">My Plans</h2>
                 <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <SearchIcon className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="search"
                        placeholder="Search plans by title or category..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-full py-3 pl-11 pr-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-light transition-shadow"
                    />
                </div>
                <div className="flex justify-center bg-gray-200 p-1 rounded-full">
                    <button
                        onClick={() => setActiveTab('All Plans')}
                        className={`w-1/2 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${activeTab === 'All Plans' ? 'bg-primary text-white shadow' : 'text-gray-600'}`}
                    >
                        All Plans
                    </button>
                    <button
                        onClick={() => setActiveTab('Subscribed')}
                        className={`w-1/2 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${activeTab === 'Subscribed' ? 'bg-primary text-white shadow' : 'text-gray-600'}`}
                    >
                        Subscribed
                    </button>
                </div>
            </div>

            <div className="p-4 space-y-8">
                {activeTab === 'Subscribed' ? (
                    <SubscribedView plans={filteredSubscribedPlans} navigate={navigate} searchQuery={searchQuery} />
                ) : (
                    <AllPlansView navigate={navigate} searchQuery={searchQuery} />
                )}
            </div>
        </div>
    );
};

const SubscribedView: React.FC<{ plans: CarePlan[], navigate: NavigateFunction, searchQuery: string }> = ({ plans, navigate, searchQuery }) => {
    if (plans.length === 0) {
        if (searchQuery.trim()) {
            return (
                <div className="text-center py-10">
                    <p className="text-lg font-semibold">No Results Found</p>
                    <p className="text-gray-500 mt-1">Your search for "{searchQuery}" did not match any of your subscribed plans.</p>
                </div>
            )
        }
        return <NonActiveState navigate={navigate} />;
    }

    if (searchQuery.trim()) {
        return (
             <Section title={`Results in "Subscribed"`}>
                <div className="grid grid-cols-1 gap-6">
                    {plans.map(plan => (
                        <CarePlanCard key={plan.id} plan={plan} navigate={navigate} size="large" />
                    ))}
                </div>
            </Section>
        )
    }

    return (
        <div className="space-y-8">
            <div>
                 <h3 className="text-xl font-bold mb-4 px-2">Your Active Plans</h3>
                <div className="flex overflow-x-auto space-x-4 pb-4 no-scrollbar">
                    {plans.map(plan => (
                         <div key={plan.id} className="bg-white p-4 rounded-xl shadow-md flex-shrink-0 w-72" onClick={() => navigate(View.INDIVIDUAL_PLAN, { planId: plan.id })}>
                            <div className="flex items-center space-x-4">
                               <ProgressRing percentage={65} size={50} strokeWidth={6} />
                               <div>
                                   <h4 className="font-bold">{plan.title}</h4>
                                   <p className="text-sm text-gray-500">Day 8 of 21</p>
                               </div>
                            </div>
                         </div>
                    ))}
                </div>
            </div>
            
            <Section title="Featured For You">
                <Carousel>
                    {CARE_PLANS.slice(0, 5).map(plan => <CarePlanCard key={plan.id} plan={plan} navigate={navigate} size="small"/>)}
                </Carousel>
            </Section>
            
            <Section title="Relaxing Music">
                <Carousel>
                    {Array.from({length: 5}).map((_, i) => (
                        <div key={i} className="flex-shrink-0 w-32 text-center">
                            <img src={`https://picsum.photos/seed/music${i}/300/300`} className="rounded-lg shadow-md w-32 h-32 object-cover" alt="music"/>
                            <p className="mt-2 text-sm font-semibold">Focus Mix {i+1}</p>
                        </div>
                    ))}
                </Carousel>
            </Section>

            <ConsultingSection />
            <TestimonialsSection />

            <div className="sticky bottom-24 p-4 z-10 -mx-4">
                 <button className="w-full bg-primary text-white font-bold py-4 px-6 rounded-xl shadow-lg text-lg transform transition-all hover:-translate-y-1 active:scale-95">
                    Continue Your Plan
                </button>
            </div>
        </div>
    );
};

const AllPlansView: React.FC<{ navigate: NavigateFunction, searchQuery: string }> = ({ navigate, searchQuery }) => {
    const [activeCategory, setActiveCategory] = useState<Category>(Category.PREMIUM);
    
    const filteredPlans = useMemo(() => {
        if (!searchQuery.trim()) return [];
        const lowercasedQuery = searchQuery.toLowerCase();
        return CARE_PLANS.filter(plan =>
            plan.title.toLowerCase().includes(lowercasedQuery) ||
            plan.category.toLowerCase().includes(lowercasedQuery)
        );
    }, [searchQuery]);

    if (searchQuery.trim()) {
        return (
            <Section title={`Results for "${searchQuery}"`}>
                {filteredPlans.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                        {filteredPlans.map(plan => (
                            <CarePlanCard key={plan.id} plan={plan} navigate={navigate} size="large" />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10">
                        <p className="text-lg font-semibold">No Plans Found</p>
                        <p className="text-gray-500 mt-1">Try adjusting your search terms.</p>
                    </div>
                )}
            </Section>
        );
    }
    
    const plansForCategory = CARE_PLANS.filter(p => p.category === activeCategory).slice(0, 5);
    return (
        <div className="space-y-8">
            <Section title="Featured Plans">
                <Carousel>
                    {CARE_PLANS.slice(0, 4).map(plan => <CarePlanCard key={plan.id} plan={plan} navigate={navigate} />)}
                </Carousel>
            </Section>
            
            <Section title="Categories">
                <div className="flex overflow-x-auto space-x-3 pb-2 no-scrollbar">
                    {CATEGORIES_ORDER.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-4 py-2 rounded-full font-semibold text-sm transition-colors duration-300 whitespace-nowrap ${
                                activeCategory === category ? 'bg-primary text-white shadow' : 'bg-white text-gray-600'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
                <div className="mt-4 grid grid-cols-1 gap-6">
                    {plansForCategory.map(plan => (
                        <CarePlanCard key={plan.id} plan={plan} navigate={navigate} size="large" />
                    ))}
                </div>
            </Section>

            <ConsultingSection />
            <TestimonialsSection />
            
             <div className="sticky bottom-24 p-4 z-10 -mx-4">
                 <button className="w-full bg-primary text-white font-bold py-4 px-6 rounded-xl shadow-lg text-lg transform transition-all hover:-translate-y-1 active:scale-95">
                    Subscribe to Start Your Journey
                </button>
            </div>
        </div>
    );
};

const NonActiveState: React.FC<{ navigate: NavigateFunction }> = ({ navigate }) => (
    <div className="text-center p-8 space-y-4">
        <img src="https://picsum.photos/seed/senior/800/600" className="w-full rounded-xl shadow-lg" alt="Exploring plans"/>
        <h2 className="text-2xl font-bold">No Care Plans Yet</h2>
        <p className="text-gray-500">Explore curated care plans for your health.</p>
        <button onClick={() => navigate(View.HOME)} className="bg-primary text-white font-bold py-3 px-6 rounded-lg">
            Browse Care Plans
        </button>
    </div>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <h3 className="text-xl font-bold mb-4 px-2">{title}</h3>
        {children}
    </div>
);

const Carousel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="flex overflow-x-auto space-x-4 pb-4 -mx-4 px-4 no-scrollbar">
        {children}
    </div>
);

const ConsultingSection: React.FC = () => (
    <Section title="Free Consulting / AI Chat">
        <Carousel>
            {['Dr. Anjali Mehta', 'Dr. Vikram Singh', 'AI Health Coach'].map((name, i) => (
                <div key={i} className="bg-white p-4 rounded-xl shadow-md flex-shrink-0 w-48 text-center">
                    <img src={`https://picsum.photos/seed/doc${i}/200/200`} className="w-20 h-20 rounded-full mx-auto object-cover" alt={name}/>
                    <p className="font-bold mt-2">{name}</p>
                    <p className="text-xs text-gray-500">{i < 2 ? 'MD, General Physician' : 'Your Personal Guide'}</p>
                    <button className="mt-3 bg-primary-light text-primary font-bold py-2 px-4 rounded-lg text-sm w-full">Chat Now</button>
                </div>
            ))}
        </Carousel>
    </Section>
);

const TestimonialsSection: React.FC = () => (
    <Section title="Success Stories">
        <Carousel>
            {TESTIMONIALS.map(t => (
                <div key={t.id} className="bg-white p-4 rounded-xl shadow-md flex-shrink-0 w-72">
                    <div className="flex items-center mb-2">
                        <img src={t.imageUrl} className="w-10 h-10 rounded-full object-cover" alt={t.name}/>
                        <div className="ml-3">
                            <p className="font-bold">{t.name}</p>
                            <p className="text-xs text-gray-500">on "{t.plan}"</p>
                        </div>
                    </div>
                    <p className="text-sm text-gray-600 italic">"{t.text}"</p>
                </div>
            ))}
        </Carousel>
    </Section>
);

export default CarePlansHomePage;