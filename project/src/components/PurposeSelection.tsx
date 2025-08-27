import React from 'react';
import { Search, Target } from 'lucide-react';
import { PurposeCard } from './PurposeCard';
import { Purpose } from '../types';

interface PurposeSelectionProps {
  purposes: Purpose[];
  selectedPurpose: string | null;
  searchTerm: string;
  openInfoPanel: string | null;
  onSelectPurpose: (id: string) => void;
  onSearchChange: (term: string) => void;
  onToggleInfo: (id: string) => void;
  t: any;
}

export const PurposeSelection: React.FC<PurposeSelectionProps> = ({
  purposes,
  selectedPurpose,
  searchTerm,
  openInfoPanel,
  onSelectPurpose,
  onSearchChange,
  onToggleInfo,
  t
}) => {
  const filteredPurposes = purposes.filter(purpose =>
    t.purposes[purpose.key].toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-6 flex items-center">
        <Target className="w-5 h-5 mr-2 text-green-600" />
        {t.selectPurpose}
      </h2>
      
      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
          placeholder={t.searchPlaceholder}
        />
      </div>
      
      {/* Purpose Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredPurposes.map((purpose) => (
          <PurposeCard
            key={purpose.id}
            purpose={purpose}
            isSelected={selectedPurpose === purpose.id}
            isInfoOpen={openInfoPanel === purpose.id}
            onSelect={onSelectPurpose}
            onToggleInfo={onToggleInfo}
            t={t}
          />
        ))}
      </div>
      
      {filteredPurposes.length === 0 && (
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-500 text-lg">No purposes found matching your search.</p>
        </div>
      )}
    </div>
  );
};