import React, { useState } from 'react';
import { Header } from './components/Header';
import { TransactionForm } from './components/TransactionForm';
import { PurposeSelection } from './components/PurposeSelection';
import { PayButton } from './components/PayButton';
import { languages, translations } from './data/languages';
import { purposes } from './data/purposes';
import { TransactionDetails } from './types';

function App() {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [searchTerm, setSearchTerm] = useState('');
  const [openInfoPanel, setOpenInfoPanel] = useState<string | null>(null);
  const [transaction, setTransaction] = useState<TransactionDetails>({
    amount: '',
    receiver: '',
    selectedPurpose: null
  });

  const t = translations[currentLanguage as keyof typeof translations];

  const handleLanguageChange = (lang: string) => {
    setCurrentLanguage(lang);
  };

  const handleSelectPurpose = (purposeId: string) => {
    setTransaction(prev => ({
      ...prev,
      selectedPurpose: prev.selectedPurpose === purposeId ? null : purposeId
    }));
  };

  const handleToggleInfo = (purposeId: string) => {
    setOpenInfoPanel(prev => prev === purposeId ? null : purposeId);
  };

  const handleProceedToPay = () => {
    if (transaction.selectedPurpose) {
      alert(`Processing payment...\nAmount: $${transaction.amount}\nReceiver: ${transaction.receiver}\nPurpose: ${transaction.selectedPurpose}`);
    }
  };

  const isPayButtonEnabled = !!(
    transaction.amount && 
    transaction.receiver && 
    transaction.selectedPurpose
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header
        currentLanguage={currentLanguage}
        languages={languages}
        onLanguageChange={handleLanguageChange}
        t={t}
      />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Transaction Form */}
          <TransactionForm
            amount={transaction.amount}
            receiver={transaction.receiver}
            onAmountChange={(amount) => setTransaction(prev => ({ ...prev, amount }))}
            onReceiverChange={(receiver) => setTransaction(prev => ({ ...prev, receiver }))}
            t={t}
          />
          
          {/* Purpose Selection */}
          <PurposeSelection
            purposes={purposes}
            selectedPurpose={transaction.selectedPurpose}
            searchTerm={searchTerm}
            openInfoPanel={openInfoPanel}
            onSelectPurpose={handleSelectPurpose}
            onSearchChange={setSearchTerm}
            onToggleInfo={handleToggleInfo}
            t={t}
          />
          
          {/* Pay Button */}
          <PayButton
            isEnabled={isPayButtonEnabled}
            onClick={handleProceedToPay}
            t={t}
          />
        </div>
      </main>
    </div>
  );
}

export default App;