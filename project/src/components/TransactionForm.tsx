import React from 'react';
import {IndianRupee, User } from 'lucide-react';

interface TransactionFormProps {
  amount: string;
  receiver: string;
  onAmountChange: (amount: string) => void;
  onReceiverChange: (receiver: string) => void;
  t: any;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({
  amount,
  receiver,
  onAmountChange,
  onReceiverChange,
  t
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
        <IndianRupee className="w-5 h-5 mr-2 text-blue-600" />
        {t.transactionDetails}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t.amount}
          </label>
          <div className="relative">
            <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="number"
              value={amount}
              onChange={(e) => onAmountChange(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="0.00"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t.receiver}
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={receiver}
              onChange={(e) => onReceiverChange(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Recipient name or ID"
            />
          </div>
        </div>
      </div>
    </div>
  );
};