
import React, { useState } from 'react';
import { User, NavigateFunction, View, CarePlan, TaskCategory, Task, Coach } from '../../types';
import { CARE_PLANS, TESTIMONIALS } from '../../constants';
import ProgressRing from '../common/ProgressRing';
import CarePlanCard from '../common/CarePlanCard';
import BackButton from '../common/BackButton';
import { CheckCircle, ChevronRight, DynamicIcon, Share2, StarIcon, BookmarkIcon, LockIcon, PlayIcon, CalendarIcon, TargetIcon, BarChart2Icon as BarChartIcon } from '../Icons';

interface IndividualPlanPageProps {
  navigate: NavigateFunction;
  goBack: () => void;
  user: User;
  planId: number;
}

const IndividualPlanPage: React.FC<IndividualPlanPageProps> = ({ navigate, goBack, user, planId }) => {
    const plan = CARE_PLANS.find(p => p.id === planId);
    const isSubscribed = user.subscribedPlanIds.includes(planId);

    if (!plan) {
        return <div className="p-8 text-center">Plan not found. <button onClick={() => navigate(View.HOME)} className="text-primary">Go Home</button></div>;
    }
    
    if (isSubscribed) {
        const completedTasksForPlan = user.completedTasks?.[planId] || [];
        const totalTasks = plan.tasks.length;
        const progressPercentage = totalTasks > 0 ? (completedTasksForPlan.length / totalTasks) * 100 : 0;

        return (
            <div className="bg-white min-h-screen">
                <SubscribedHero 
                    plan={plan} 
                    goBack={goBack} 
                    progress={progressPercentage}
                    completedCount={completedTasksForPlan.length}
                    totalCount={totalTasks}
                />
                <div className="p-6 space-y-8">
                    <SubscribedView plan={plan} navigate={navigate} />
                </div>
                <SubscribedStickyFooter plan={plan} navigate={navigate} />
            </div>
        );
    }

    return <NotSubscribedView plan={plan} navigate={navigate} goBack={goBack} />;
};


// ===================================================================================
// SUBSCRIBED VIEW (Existing logic, slightly refactored for clarity)
// ===================================================================================

const SubscribedHero: React.FC<{ plan: CarePlan; goBack: () => void; progress: number; completedCount: number; totalCount: number; }> = ({ plan, goBack, progress, completedCount, totalCount }) => (
    <div className="relative">
        <BackButton onClick={goBack} className="absolute top-4 left-4 z-10" />
        <img src={"https://picsum.photos/seed/subscribed/800/600"} alt={plan.title} className="w-full h-64 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 text-white w-full">
            <div className="flex items-center gap-4 mb-4">
                <ProgressRing percentage={progress} size={80} strokeWidth={8} />
                <div>
                     <p className="font-semibold">{completedCount} of {totalCount} tasks completed</p>
                     <p className="text-sm opacity-80">You're doing great!</p>
                </div>
            </div>
            <h1 className="text-3xl font-bold">{plan.title}</h1>
            <p className="opacity-90">{plan.subtitle}</p>
        </div>
    </div>
);

const SubscribedView: React.FC<{ plan: CarePlan; navigate: NavigateFunction }> = ({ plan, navigate }) => {
    const taskCategoryColors: { [key in TaskCategory]: string } = {
        [TaskCategory.NUTRITION]: 'bg-green-100 text-green-800',
        [TaskCategory.PHYSICAL]: 'bg-blue-100 text-blue-800',
        [TaskCategory.MENTAL]: 'bg-purple-100 text-purple-800',
        [TaskCategory.CONTENT]: 'bg-orange-100 text-orange-800',
    };
    
    return (
        <>
            <Section title="Today's Tasks">
                <div className="space-y-3">
                    {plan.tasks.map(task => (
                        <div key={task.id} onClick={() => navigate(View.TASK_FLOW, { planId: plan.id, taskId: task.id, stage: 'preview' })} className="bg-white p-4 rounded-lg shadow-sm border flex items-center justify-between active:scale-[0.98] transition-transform">
                            <div className="flex items-center">
                                <div className={`w-12 h-12 rounded-full ${taskCategoryColors[task.category]} flex items-center justify-center mr-4`}>
                                    <DynamicIcon name={task.category.split(' ')[0]} className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="font-bold">{task.title}</p>
                                    <p className="text-sm text-gray-500">{task.subtitle}</p>
                                </div>
                            </div>
                            <ChevronRight className="w-6 h-6 text-gray-400" />
                        </div>
                    ))}
                </div>
            </Section>

             <Section title="AI-based Insights">
                <div className="bg-primary-light p-4 rounded-lg">
                    <p className="font-bold text-primary">Personalized Insight</p>
                    <p className="text-sm text-gray-700 mt-1">"We noticed your sleep quality improves on days you complete the 15-min Yoga Flow. Keep it up!"</p>
                </div>
            </Section>

            <Section title="Content For You">
                 <div className="flex overflow-x-auto space-x-4 pb-2 no-scrollbar">
                    {Array.from({length: 4}).map((_, i) => (
                        <div key={i} className="flex-shrink-0 w-40">
                             <img src={`https://picsum.photos/seed/content${i}/400/300`} className="rounded-lg shadow w-full h-24 object-cover" alt="content"/>
                             <p className="mt-2 text-sm font-semibold leading-tight">The Science of Healthy Habits</p>
                        </div>
                    ))}
                 </div>
            </Section>
        </>
    );
};

const SubscribedStickyFooter: React.FC<{plan: CarePlan, navigate: NavigateFunction}> = ({ plan, navigate }) => (
    <div className="sticky bottom-0 bg-white/90 backdrop-blur-sm p-4 border-t z-10">
        <div className="flex items-center gap-3">
            <button 
                onClick={() => navigate(View.TASK_FLOW, { planId: plan.id, taskId: plan.tasks[0].id, stage: 'list' })} 
                className="w-full bg-primary text-white font-bold py-4 rounded-xl text-lg shadow-md active:scale-95 transition-transform"
            >
                Continue Your Plan
            </button>
            <button className="p-4 bg-gray-200 rounded-xl"><Share2 className="w-6 h-6 text-gray-600"/></button>
        </div>
    </div>
);


// ===================================================================================
// NOT SUBSCRIBED VIEW (New design)
// ===================================================================================

const NotSubscribedView: React.FC<{ plan: CarePlan; navigate: NavigateFunction, goBack: () => void }> = ({ plan, navigate, goBack }) => {
    const [bookmarked, setBookmarked] = useState(false);
    const [openAccordion, setOpenAccordion] = useState<string | null>(plan.whatYouGet[0]?.title || null);

    return (
        <div className="bg-gray-50 min-h-screen relative pb-32">
            {/* Header */}
            <header className="sticky top-0 z-20 bg-gray-50/80 backdrop-blur-sm p-4 flex items-center justify-between">
                <BackButton onClick={goBack} />
                <h2 className="font-bold text-lg truncate mx-4">{plan.title}</h2>
                <button onClick={() => setBookmarked(!bookmarked)} className="p-2 active:scale-95 transition-transform">
                    <BookmarkIcon className="w-6 h-6 text-gray-700" filled={bookmarked} />
                </button>
            </header>

            {/* Hero */}
            <div className="relative">
                <img src={plan.imageUrl} alt={plan.title} className="w-full h-56 object-cover"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-5 text-white">
                    <span className="bg-white/20 text-white text-xs font-bold px-2 py-1 rounded-full">{plan.category}</span>
                    <h1 className="text-3xl font-bold mt-2">{plan.title}</h1>
                    <p className="text-base mt-1">{plan.tagline}</p>
                </div>
            </div>

            <div className="p-5 space-y-8">
                {/* Plan Info Row */}
                <div className="flex justify-around bg-white p-3 rounded-xl shadow-md -mt-12 relative z-10">
                    <InfoChip icon={<CalendarIcon className="w-5 h-5 text-primary"/>} label="Duration" value={plan.duration} />
                    <InfoChip icon={<TargetIcon className="w-5 h-5 text-primary"/>} label="Focus" value={plan.focusAreas[0]} />
                    <InfoChip icon={<BarChartIcon className="w-5 h-5 text-primary"/>} label="Level" value={plan.level} />
                </div>
                
                {/* What You'll Get */}
                <Section title="What You’ll Get">
                    <div className="space-y-2">
                        {plan.whatYouGet.map(item => (
                            <AccordionItem 
                                key={item.title}
                                title={item.title}
                                content={item.description}
                                isOpen={openAccordion === item.title}
                                onClick={() => setOpenAccordion(openAccordion === item.title ? null : item.title)}
                            />
                        ))}
                    </div>
                </Section>
                
                {/* Limited Task Preview */}
                <Section title="A Peek Inside: Day 1">
                    <div className="space-y-3">
                        {plan.tasks.slice(0, 3).map((task, index) => (
                            <TaskPreviewCard key={task.id} task={task} isLocked={index > 1} />
                        ))}
                    </div>
                </Section>

                {/* Coaches */}
                <Section title="Meet Your Coaches">
                    <div className="flex overflow-x-auto space-x-4 pb-2 no-scrollbar -mx-5 px-5">
                        {plan.coaches.map(coach => <CoachCard key={coach.name} coach={coach} />)}
                    </div>
                </Section>
                
                {/* Testimonials */}
                <Section title="Success Stories">
                     <div className="flex overflow-x-auto space-x-4 pb-2 no-scrollbar -mx-5 px-5">
                        {TESTIMONIALS.slice(0, 3).map(t => (
                            <div key={t.id} className="bg-white p-4 rounded-xl shadow-md flex-shrink-0 w-72">
                                <div className="flex items-center mb-2">
                                    <img src={t.imageUrl} className="w-10 h-10 rounded-full object-cover" alt={t.name}/>
                                    <div className="ml-3">
                                        <p className="font-bold">{t.name}</p>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600 italic">"{t.text}"</p>
                            </div>
                        ))}
                    </div>
                </Section>
            </div>

            {/* Sticky CTA */}
            <div className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto p-4 z-20">
                <div className="bg-gradient-to-t from-white to-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-2xl">
                    <button 
                        onClick={() => navigate(View.PURCHASE_FLOW, { planId: plan.id })}
                        className="w-full bg-primary text-white font-bold py-4 rounded-full text-lg shadow-lg active:scale-95 transition-transform"
                    >
                        Subscribe to Unlock Full Plan
                    </button>
                    {plan.hasFreeTrial && (
                         <button className="w-full mt-3 bg-transparent border-2 border-primary text-primary font-bold py-3.5 rounded-full text-lg active:scale-95 transition-transform">
                            Start Free Trial
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

// Sub-components for NotSubscribedView
const InfoChip: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
    <div className="text-center">
        <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center mx-auto">{icon}</div>
        <p className="text-xs text-gray-500 mt-1">{label}</p>
        <p className="font-bold text-sm">{value}</p>
    </div>
);

const AccordionItem: React.FC<{ title: string, content: string, isOpen: boolean, onClick: () => void }> = ({ title, content, isOpen, onClick }) => (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <button onClick={onClick} className="w-full p-4 flex justify-between items-center text-left">
            <span className="font-semibold">{title}</span>
            <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} />
        </button>
        <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40' : 'max-h-0'}`}>
            <p className="px-4 pb-4 text-gray-600 text-sm">{content}</p>
        </div>
    </div>
);

const TaskPreviewCard: React.FC<{ task: Task, isLocked: boolean }> = ({ task, isLocked }) => {
    const iconMap: { [key in TaskCategory]: React.ReactNode } = {
        [TaskCategory.NUTRITION]: <DynamicIcon name="Nutrition" className="w-6 h-6 text-green-600" />,
        [TaskCategory.PHYSICAL]: <DynamicIcon name="Exercise" className="w-6 h-6 text-blue-600" />,
        [TaskCategory.MENTAL]: <DynamicIcon name="Journal" className="w-6 h-6 text-purple-600" />,
        [TaskCategory.CONTENT]: <PlayIcon className="w-6 h-6 text-orange-600" />,
    };
    const colorMap: { [key in TaskCategory]: string } = {
        [TaskCategory.NUTRITION]: 'bg-green-100',
        [TaskCategory.PHYSICAL]: 'bg-blue-100',
        [TaskCategory.MENTAL]: 'bg-purple-100',
        [TaskCategory.CONTENT]: 'bg-orange-100',
    };
    return (
        <div className="bg-white p-3 rounded-lg shadow-sm flex items-center justify-between relative overflow-hidden">
            <div className="flex items-center">
                <div className={`w-12 h-12 rounded-lg ${colorMap[task.category]} flex items-center justify-center mr-4`}>
                    {iconMap[task.category]}
                </div>
                <div>
                    <p className="font-bold text-sm">{task.category}</p>
                    <p className="text-gray-600 text-sm">{task.subtitle}</p>
                </div>
            </div>
             {isLocked ? (
                 <div className="absolute inset-0 bg-white/50 backdrop-blur-[2px] flex items-center justify-end pr-6">
                     <LockIcon className="w-6 h-6 text-gray-500" />
                 </div>
             ) : (
                <div className="pr-2">
                    {task.category === TaskCategory.PHYSICAL ? <PlayIcon className="w-6 h-6 text-gray-400" /> : <CheckCircle className="w-6 h-6 text-gray-300" />}
                </div>
             )}
        </div>
    );
};

const CoachCard: React.FC<{ coach: Coach }> = ({ coach }) => (
    <div className="bg-white p-3 rounded-xl shadow-md text-center flex-shrink-0 w-36">
        <img src={coach.imageUrl} alt={coach.name} className="w-20 h-20 rounded-full object-cover mx-auto" />
        <p className="font-bold mt-2 text-sm">{coach.name}</p>
        <p className="text-xs text-gray-500">{coach.specialty}</p>
    </div>
);


const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        {children}
    </div>
);

export default IndividualPlanPage;