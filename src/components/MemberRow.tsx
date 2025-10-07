import { MemberStats } from '../utils/calculations';
import { Zap } from 'lucide-react';

interface MemberRowProps {
  stats: MemberStats;
  onClick: () => void;
}

export function MemberRow({ stats, onClick }: MemberRowProps) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-white/90 backdrop-blur-sm border-2 border-purple-200 rounded-xl p-3 md:p-4 hover:shadow-xl hover:border-pink-400 transition-all text-left group transform hover:scale-102"
    >
      <div className="flex items-center justify-between">
        <div className="flex-1 flex items-center gap-1.5 md:gap-2 min-w-0">
          <Zap className="w-4 h-4 md:w-5 md:h-5 text-orange-500 group-hover:text-pink-500 transition-colors flex-shrink-0" />
          <h3 className="text-sm md:text-lg font-bold text-gray-900 group-hover:bg-gradient-to-r group-hover:from-pink-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all truncate">
            {stats.memberName}
          </h3>
        </div>
        <div className="flex items-center gap-3 md:gap-8">
          <div className="text-right">
            <p className="text-[10px] md:text-xs text-purple-600 font-semibold">This Week</p>
            <p className="text-base md:text-xl font-bold bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
              {stats.currentWeekKm.toFixed(2)} km
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] md:text-xs text-purple-600 font-semibold">Total</p>
            <p className="text-base md:text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {stats.totalKm.toFixed(2)} km
            </p>
          </div>
        </div>
      </div>
    </button>
  );
}
