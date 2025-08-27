import React from 'react';
import { CreditCard, AlertCircle } from 'lucide-react';

interface PayButtonProps {
  isEnabled: boolean;
  onClick: () => void;
  t: any;
}

export const PayButton: React.FC<PayButtonProps> = ({ isEnabled, onClick, t }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <button
        onClick={onClick}
        disabled={!isEnabled}
        className={`w-full py-4 px-6 rounded-lg font-semibold text-lg flex items-center justify-center space-x-3 transition-all duration-300 transform ${
          isEnabled
            ? 'bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white shadow-md hover:shadow-lg hover:scale-105'
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
        }`}
      >
        <CreditCard className="w-5 h-5" />
        <span>{t.proceedToPay}</span>
      </button>
      
      {!isEnabled && (
        <div className="mt-4 flex items-center space-x-2 text-amber-600 bg-amber-50 p-3 rounded-lg">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-medium">{t.selectPurposeFirst}</span>
        </div>
      )}
    </div>
  );
};