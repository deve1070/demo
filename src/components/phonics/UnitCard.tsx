import { Lock, CheckCircle, Play } from 'lucide-react';
import type { PhonicsUnit } from '../../types';

interface UnitCardProps {
  unit: PhonicsUnit;
  isCompleted: boolean;
  isUnlocked: boolean;
  onSelect: () => void;
  order: number;
}

export default function UnitCard({ unit, isCompleted, isUnlocked, onSelect, order }: UnitCardProps) {
  return (
    <button
      onClick={isUnlocked ? onSelect : undefined}
      disabled={!isUnlocked}
      className={`relative card transition-all duration-200 ${
        isUnlocked
          ? 'hover:scale-105 cursor-pointer bg-gradient-to-br from-blue-50 to-green-50'
          : 'opacity-50 cursor-not-allowed bg-gray-100'
      } ${isCompleted ? 'border-green-500 border-4' : ''}`}
    >
      {isCompleted && (
        <div className="absolute top-4 right-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
      )}
      
      {!isUnlocked && (
        <div className="absolute top-4 right-4">
          <Lock className="w-8 h-8 text-gray-400" />
        </div>
      )}
      
      <div className="text-center">
        <div className="text-6xl font-bold text-blue-600 mb-4">
          {unit.sound.letter.toUpperCase()}
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">
          Unit {order}
        </h3>
        <p className="text-gray-600 mb-4">{unit.sound.description}</p>
        <div className="flex items-center justify-center gap-2 text-blue-600">
          {isUnlocked && <Play className="w-5 h-5" />}
          <span className="font-semibold">
            {isUnlocked ? 'Start Learning' : 'Locked'}
          </span>
        </div>
      </div>
    </button>
  );
}

