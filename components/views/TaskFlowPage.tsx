import React, { useState, useEffect } from 'react';
import { NavigateFunction, View } from '../../types';
import { TASKS, CARE_PLANS } from '../../constants';
import { CheckCircle } from '../Icons';
import BackButton from '../common/BackButton';

type Stage = 'list' | 'preview' | 'in-progress' | 'completed';

interface TaskFlowPageProps {
    navigate: NavigateFunction;
    goBack: () => void;
    planId: number;
    taskId: number;
    initialStage?: Stage;
    onTaskComplete: (taskId: number) => void;
}

const TaskFlowPage: React.FC<TaskFlowPageProps> = ({ navigate, goBack, planId, taskId, initialStage = 'preview', onTaskComplete }) => {
    const [stage, setStage] = useState<Stage>(initialStage);
    const plan = CARE_PLANS.find(p => p.id === planId);
    const task = TASKS.find(t => t.id === taskId);
    const tasksForPlan = plan?.tasks || [];

    if (!task || !plan) {
        return <div>Task or Plan not found</div>;
    }

    const handleComplete = () => {
        setStage('completed');
        setTimeout(() => onTaskComplete(task.id), 500);
    }

    switch (stage) {
        case 'list':
            return <TasksListPage tasks={tasksForPlan} navigate={navigate} goBack={goBack} planId={planId} />;
        case 'preview':
            return <TaskPreviewPage task={task} goBack={goBack} onStart={() => setStage('in-progress')} />;
        case 'in-progress':
            return <TaskInProgressPage task={task} goBack={goBack} onComplete={handleComplete} />;
        case 'completed':
            return <TaskCompletionPage task={task} goBack={goBack} onNext={() => onTaskComplete(task.id)} />;
        default:
            return null;
    }
};


const TasksListPage: React.FC<{ tasks: any[], navigate: NavigateFunction, goBack: () => void, planId: number }> = ({ tasks, navigate, goBack, planId }) => (
    <div className="p-6">
        <div className="flex items-center mb-4">
            <BackButton onClick={goBack} className="static -ml-2 mr-2" />
            <h1 className="text-2xl font-bold">Today’s Tasks</h1>
        </div>
        <p className="text-gray-500 mb-6">Complete {tasks.length} tasks to progress Day 5</p>
        <div className="space-y-4">
            {tasks.map(task => (
                <div key={task.id} onClick={() => navigate(View.TASK_FLOW, { planId, taskId: task.id, stage: 'preview' })} className="bg-white p-4 rounded-lg shadow-sm border flex items-center cursor-pointer">
                    {/* Icon can be added here */}
                    <div>
                        <p className="font-bold">{task.title}</p>
                        <p className="text-sm text-gray-500">{task.subtitle}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
);


const TaskPreviewPage: React.FC<{ task: any, goBack: () => void, onStart: () => void }> = ({ task, goBack, onStart }) => (
    <div className="bg-white min-h-screen relative">
        <BackButton onClick={goBack} className="absolute top-4 left-4 z-10" />
        <img src={task.imageUrl} alt={task.title} className="w-full h-60 object-cover" />
        <div className="p-6">
            <h1 className="text-3xl font-bold">{task.title}</h1>
            <p className="text-gray-600 mt-1">{task.subtitle}</p>
            
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-bold mb-2">What You’ll Do</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                    {task.steps.map((step: string, i: number) => <li key={i}>{step}</li>)}
                </ul>
            </div>

             <div className="mt-4 p-4 bg-primary-light rounded-lg">
                <h3 className="font-bold mb-2 text-primary">Why It Matters</h3>
                <p className="text-gray-800 text-sm">{task.whyItMatters}</p>
            </div>
            
            <p className="mt-6 text-center text-gray-500">Time Required: <strong>{task.timeRequired} minutes</strong></p>

            <div className="mt-6 space-y-3">
                 <button onClick={onStart} className="w-full bg-primary text-white font-bold py-4 rounded-xl text-lg shadow-md active:scale-95 transition-transform">
                    Start Task
                </button>
                 <button className="w-full bg-gray-200 text-gray-700 font-bold py-3 rounded-xl active:scale-95 transition-transform">
                    Remind Me Later
                </button>
            </div>
        </div>
    </div>
);


const TaskInProgressPage: React.FC<{ task: any, goBack: () => void, onComplete: () => void }> = ({ task, goBack, onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [timeLeft, setTimeLeft] = useState(task.timeRequired * 60);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
            setProgress(p => Math.min(p + (100 / (task.timeRequired * 60)), 100));
        }, 1000);
        return () => clearInterval(timer);
    }, [task.timeRequired]);

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <div className="p-6 flex flex-col h-screen bg-gray-50 relative">
            <BackButton onClick={goBack} className="absolute top-6 left-6 z-10" />
            <div className="text-center my-8">
                <p className="text-lg text-gray-500">{task.title}</p>
                <h1 className="text-5xl font-bold tracking-tighter">{formatTime(timeLeft)}</h1>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-8">
                <div className="bg-primary h-2.5 rounded-full" style={{ width: `${progress}%`, transition: 'width 0.5s linear' }}></div>
            </div>
            
            <div className="flex-grow">
                <h3 className="font-bold mb-4 text-lg">Step-by-step Guide</h3>
                <ul className="space-y-4">
                    {task.steps.map((step: string, i: number) => (
                        <li key={i} className="flex items-center text-gray-700">
                             <div className="w-6 h-6 rounded-full border-2 border-primary text-primary flex items-center justify-center mr-4 font-bold text-sm">{i+1}</div>
                            {step}
                        </li>
                    ))}
                </ul>
            </div>
            
            <button onClick={onComplete} className="w-full bg-primary text-white font-bold py-4 rounded-xl text-lg shadow-md active:scale-95 transition-transform mt-auto mb-4">
                Complete Task
            </button>
        </div>
    );
};

const TaskCompletionPage: React.FC<{ task: any, goBack: () => void, onNext: () => void }> = ({ task, goBack, onNext }) => {
    return (
        <div className="flex flex-col items-center justify-center h-screen text-center p-8 bg-white relative">
            <BackButton onClick={goBack} className="absolute top-6 left-6 z-10" />
            <CheckCircle className="w-24 h-24 text-green-500 mb-6" />
            <h1 className="text-3xl font-bold">Task Completed!</h1>
            <p className="text-gray-600 mt-2">Great job, Rahul! You’re one step closer.</p>
            <p className="mt-4 font-semibold">You've completed: "{task.title}"</p>
            
            <div className="mt-10 w-full space-y-3">
                 <button onClick={onNext} className="w-full bg-primary text-white font-bold py-4 rounded-xl text-lg shadow-md active:scale-95 transition-transform">
                    Next Task
                </button>
                 <button onClick={goBack} className="w-full bg-gray-200 text-gray-700 font-bold py-3 rounded-xl active:scale-95 transition-transform">
                    View Insights
                </button>
            </div>
        </div>
    );
};

export default TaskFlowPage;