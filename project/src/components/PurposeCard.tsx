import React from 'react';
import { MoreVertical, Info } from 'lucide-react';
import { Purpose } from '../types';

interface PurposeCardProps {
  purpose: Purpose;
  isSelected: boolean;
  isInfoOpen: boolean;
  onSelect: (id: string) => void;
  onToggleInfo: (id: string) => void;
  t: any;
}

export const PurposeCard: React.FC<PurposeCardProps> = ({
  purpose,
  isSelected,
  isInfoOpen,
  onSelect,
  onToggleInfo,
  t
}) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="relative">
      <div
        className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
          isSelected
            ? 'border-blue-500 bg-blue-50 shadow-md'
            : 'border-gray-200 bg-white hover:border-gray-300'
        }`}
        onClick={() => onSelect(purpose.id)}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{purpose.icon}</span>
            <span className="font-medium text-gray-800">
              {t.purposes[purpose.key]}
            </span>
          </div>
          
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsMenuOpen(!isMenuOpen);
              }}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors duration-150"
            >
              <MoreVertical className="w-4 h-4 text-gray-500" />
            </button>
            
            {isMenuOpen && (
              <div className="absolute right-0 top-8 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-10 animate-in fade-in-0 zoom-in-95 duration-100">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleInfo(purpose.id);
                    setIsMenuOpen(false);
                  }}
                  className="w-full flex items-center space-x-2 px-3 py-2 text-left hover:bg-gray-50 rounded-lg transition-colors duration-150"
                >
                  <Info className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700">{t.info}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {isInfoOpen && (
        <div className="mt-3 p-4 bg-blue-50 border border-blue-200 rounded-lg animate-in slide-in-from-top-1 duration-200">
          <p className="text-sm text-gray-700 leading-relaxed">
            {t.purposeInfo[purpose.key]}
          </p>
        </div>
      )}
    </div>
  );
};