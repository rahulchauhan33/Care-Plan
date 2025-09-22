import React, { useState } from 'react';
import { NavigateFunction, View, CarePlan, User, PurchaseStatus } from '../../types';
import { CheckCircle, WalletIcon } from '../Icons';
import BackButton from '../common/BackButton';

// FIX: Define the Stage type for the purchase flow.
type Stage = 'options' | 'status';

interface PurchaseFlowPageProps {
    navigate: NavigateFunction;
    goBack: () => void;
    plan: CarePlan | undefined;
    user: User;
    onPurchase: (planId: number, status: PurchaseStatus) => void;
}

const PurchaseFlowPage: React.FC<PurchaseFlowPageProps> = ({ navigate, goBack, plan, user, onPurchase }) => {
    const [stage, setStage] = useState<Stage>('options');
    const [status, setStatus] = useState<PurchaseStatus | null>(null);

    if (!plan) {
        return <div className="p-8 text-center">Plan details not available. <button onClick={() => navigate(View.HOME)} className="text-primary">Go Home</button></div>;
    }
    
    const handlePay = () => {
        setStatus(PurchaseStatus.PENDING);
        setStage('status');
        setTimeout(() => {
            if (user.walletBalance >= plan.price) {
                setStatus(PurchaseStatus.SUCCESS);
                onPurchase(plan.id, PurchaseStatus.SUCCESS);
            } else {
                setStatus(PurchaseStatus.FAILURE);
                onPurchase(plan.id, PurchaseStatus.FAILURE);
            }
        }, 2000);
    };

    if (stage === 'status' && status) {
        return <PurchaseStatusScreen status={status} plan={plan} navigate={navigate} onRetry={handlePay} />;
    }

    return (
        <div className="p-6 bg-gray-50 min-h-screen relative">
            <BackButton onClick={goBack} className="absolute top-6 left-6" />
            <div className="pt-12">
                <h1 className="text-3xl font-bold mb-2 text-center">Confirm Purchase</h1>
                <p className="text-gray-500 mb-8 text-center">You're about to subscribe to an amazing plan.</p>

                <div className="bg-white p-5 rounded-xl shadow-md mb-8">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-bold text-lg">{plan.title}</p>
                            <p className="text-sm text-gray-500">{plan.category}</p>
                        </div>
                        <p className="text-xl font-bold text-primary">₹{plan.price}</p>
                    </div>
                    <div className="border-t my-4"></div>
                    <p className="text-sm text-gray-600">{plan.description}</p>
                </div>

                <h2 className="text-xl font-bold mb-4">Payment Options</h2>

                <div className="space-y-4">
                    <div className="bg-white p-5 rounded-xl shadow-md border-2 border-primary">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center">
                                <WalletIcon className="w-6 h-6 text-primary mr-3" />
                                <p className="font-semibold">JIVI Wallet</p>
                            </div>
                            <p className="text-gray-600 font-medium">Balance: ₹{user.walletBalance.toLocaleString()}</p>
                        </div>
                        {user.walletBalance < plan.price && <p className="text-red-500 text-sm mt-2">Insufficient balance.</p>}
                    </div>
                    
                    <div className="bg-white p-5 rounded-xl shadow-md">
                        <p className="font-semibold">Redeem Code</p>
                        <input type="text" placeholder="Enter unique code" className="mt-2 w-full p-2 border rounded-lg"/>
                    </div>
                </div>

                <div className="mt-10">
                    <button 
                        onClick={handlePay}
                        disabled={user.walletBalance < plan.price}
                        className="w-full bg-primary text-white font-bold py-4 rounded-xl text-lg shadow-md active:scale-95 transition-transform disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        Pay Now (₹{plan.price})
                    </button>
                </div>
            </div>
        </div>
    );
};


const PurchaseStatusScreen: React.FC<{ status: PurchaseStatus, plan: CarePlan, navigate: NavigateFunction, onRetry: () => void }> = ({ status, plan, navigate, onRetry }) => {
    switch (status) {
        case PurchaseStatus.SUCCESS:
            return (
                <div className="flex flex-col items-center justify-center h-screen text-center p-8 bg-white">
                    <CheckCircle className="w-24 h-24 text-green-500 mb-6" />
                    <h1 className="text-3xl font-bold">Congratulations!</h1>
                    <p className="text-gray-600 mt-2">You’ve joined the "{plan.title}" plan.</p>
                    <p className="mt-4 text-sm text-gray-500">Redirecting you to your new plan...</p>
                </div>
            );
        case PurchaseStatus.PENDING:
             return (
                <div className="flex flex-col items-center justify-center h-screen text-center p-8 bg-white">
                    <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-primary mb-6"></div>
                    <h1 className="text-3xl font-bold">Processing...</h1>
                    <p className="text-gray-600 mt-2">Your payment is being processed. Please wait.</p>
                </div>
            );
        case PurchaseStatus.FAILURE:
            return (
                <div className="flex flex-col items-center justify-center h-screen text-center p-8 bg-white">
                    <div className="w-24 h-24 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </div>
                    <h1 className="text-3xl font-bold">Payment Failed</h1>
                    <p className="text-gray-600 mt-2">There was an issue with your payment.</p>
                    <div className="mt-10 w-full space-y-3">
                         <button onClick={onRetry} className="w-full bg-primary text-white font-bold py-4 rounded-xl text-lg shadow-md active:scale-95 transition-transform">
                            Retry Payment
                        </button>
                         <button onClick={() => navigate(View.INDIVIDUAL_PLAN, {planId: plan.id})} className="w-full bg-gray-200 text-gray-700 font-bold py-3 rounded-xl active:scale-95 transition-transform">
                            Back to Plan
                        </button>
                    </div>
                </div>
            );
    }
}


export default PurchaseFlowPage;