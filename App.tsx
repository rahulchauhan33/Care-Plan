
import React, { useState, useEffect, useCallback } from 'react';
import { View, CarePlan, Task, User, PurchaseStatus } from './types';
import { CARE_PLANS, TASKS } from './constants';

import HomePage from './components/views/HomePage';
import CarePlansHomePage from './components/views/CarePlansHomePage';
import IndividualPlanPage from './components/views/IndividualPlanPage';
import TaskFlowPage from './components/views/TaskFlowPage';
import PurchaseFlowPage from './components/views/PurchaseFlowPage';
import FeedPage from './components/views/FeedPage';
import BottomNav from './components/layout/BottomNav';
import Confetti from './components/common/Confetti';
import { CheckCircle } from './components/Icons';

interface HistoryState {
    view: View;
    context: any;
}

const Toast: React.FC<{ message: string }> = ({ message }) => (
    <div className="fixed top-16 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg z-50 animate-fade-in-down flex items-center gap-3">
      <CheckCircle className="w-6 h-6"/>
      <span>{message}</span>
    </div>
);

const App: React.FC = () => {
    const [history, setHistory] = useState<HistoryState[]>([{ view: View.HOME, context: null }]);
    const { view: currentView, context: viewContext } = history[history.length - 1];
    
    const [showConfetti, setShowConfetti] = useState(false);
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    const [user, setUser] = useState<User>({
        name: 'Rahul',
        walletBalance: 1500,
        subscribedPlanIds: [1],
        completedTasks: {
            1: [101, 102] // Pre-complete two tasks for demonstration
        },
    });

    const triggerConfetti = () => {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
    };

    const showToast = (message: string) => {
        setToastMessage(message);
        setTimeout(() => setToastMessage(null), 4000);
    };

    const navigate = useCallback((view: View, context: any = null, options: { replace?: boolean } = {}) => {
        window.scrollTo(0, 0);
        setHistory(prevHistory => {
            const newHistory = options.replace ? prevHistory.slice(0, 1) : [...prevHistory];
            if (options.replace) {
                return [{ view, context }];
            }
            // Prevent pushing the same page twice
            const current = newHistory[newHistory.length - 1];
            if (current.view === view && JSON.stringify(current.context) === JSON.stringify(context)) {
                return newHistory;
            }
            return [...newHistory, { view, context }];
        });
    }, []);
    
    const goBack = useCallback(() => {
        setHistory(prevHistory => {
            if (prevHistory.length > 1) {
                return prevHistory.slice(0, -1);
            }
            return prevHistory;
        });
    }, []);

    const handlePurchase = (planId: number, status: PurchaseStatus) => {
        if (status === PurchaseStatus.SUCCESS) {
            setUser(prevUser => ({
                ...prevUser,
                subscribedPlanIds: [...prevUser.subscribedPlanIds, planId],
                walletBalance: prevUser.walletBalance - (CARE_PLANS.find(p => p.id === planId)?.price || 0)
            }));
            triggerConfetti();
             // After success, go back from purchase screen and then navigate to the plan
            setTimeout(() => {
                goBack();
                navigate(View.INDIVIDUAL_PLAN, { planId });
            }, 1500);
        }
    };

    const handleTaskComplete = (taskId: number) => {
        triggerConfetti();
        
        const planId = viewContext?.planId;
        const completedTask = TASKS.find(t => t.id === taskId);

        if (planId && completedTask) {
            // Update user's completed tasks
            setUser(prevUser => {
                const completedForPlan = prevUser.completedTasks[planId] || [];
                if (completedForPlan.includes(taskId)) {
                    return prevUser; // Already completed
                }
                return {
                    ...prevUser,
                    completedTasks: {
                        ...prevUser.completedTasks,
                        [planId]: [...completedForPlan, taskId],
                    }
                };
            });
            
            // Show encouraging message
            showToast(`Great job on completing "${completedTask.title}"!`);
        }

        const currentPlan = CARE_PLANS.find(p => p.id === planId);
        if (currentPlan) {
            const currentTaskIndex = currentPlan.tasks.findIndex(t => t.id === taskId);
            
            // Go back from TaskFlowPage to the IndividualPlanPage
            goBack();

            // If there's a next task, navigate to it
            if (currentTaskIndex < currentPlan.tasks.length - 1) {
                const nextTask = currentPlan.tasks[currentTaskIndex + 1];
                navigate(View.TASK_FLOW, { planId: viewContext.planId, taskId: nextTask.id, stage: 'preview' });
            }
            // If it's the last task, we simply stay on the IndividualPlanPage.
        }
    };

    const renderView = () => {
        const props = { navigate, goBack, user };
        switch (currentView) {
            case View.HOME:
                return <HomePage navigate={navigate} user={user} />;
            case View.CARE_PLANS_HOME:
                return <CarePlansHomePage navigate={navigate} user={user} />;
            case View.INDIVIDUAL_PLAN:
                return <IndividualPlanPage {...props} planId={viewContext?.planId} />;
            case View.TASK_FLOW:
                 return <TaskFlowPage 
                    {...props}
                    planId={viewContext?.planId} 
                    taskId={viewContext?.taskId}
                    initialStage={viewContext?.stage}
                    onTaskComplete={handleTaskComplete}
                />;
            case View.PURCHASE_FLOW:
                return <PurchaseFlowPage 
                    {...props}
                    plan={CARE_PLANS.find(p => p.id === viewContext?.planId)} 
                    onPurchase={handlePurchase}
                />;
            case View.FEED:
                return <FeedPage navigate={navigate} />;
            default:
                return <HomePage navigate={navigate} user={user} />;
        }
    };
    
    const showBottomNav = [View.HOME, View.CARE_PLANS_HOME, View.FEED].includes(currentView);

    return (
        <div className="font-sans bg-gray-50 text-gray-800 min-h-screen max-w-lg mx-auto shadow-2xl relative">
            {toastMessage && <Toast message={toastMessage} />}
            {showConfetti && <Confetti />}
            <main className={showBottomNav ? 'pb-24' : ''}>
                {renderView()}
            </main>
            {showBottomNav && <BottomNav navigate={navigate} currentView={currentView} />}
        </div>
    );
};

export default App;