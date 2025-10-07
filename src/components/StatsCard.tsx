import { Trophy, TrendingUp } from 'lucide-react';
import { ReactNode, useState } from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: 'trophy' | 'trending';
  highlight?: boolean;
  color?: 'pink' | 'purple' | 'blue' | 'orange';
  hoverContent?: ReactNode;
}

export function StatsCard({ title, value, subtitle, icon, highlight, color = 'pink', hoverContent }: StatsCardProps) {
  const [showHover, setShowHover] = useState(false);

  const colorClasses = {
    pink: {
      bg: 'bg-gradient-to-br from-pink-500 to-rose-600',
      iconBg: 'bg-pink-100',
      iconColor: 'text-pink-600'
    },
    purple: {
      bg: 'bg-gradient-to-br from-purple-500 to-indigo-600',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
    blue: {
      bg: 'bg-gradient-to-br from-blue-500 to-cyan-600',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    orange: {
      bg: 'bg-gradient-to-br from-orange-500 to-amber-600',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600'
    }
  };

  const selectedColor = colorClasses[color];

  return (
    <div
      className="relative"
      onMouseEnter={() => setShowHover(true)}
      onMouseLeave={() => setShowHover(false)}
    >
      <div className={`rounded-xl p-3 md:p-6 shadow-lg transform hover:scale-105 transition-all duration-300 border-2 ${
        highlight
          ? `${selectedColor.bg} text-white border-transparent`
          : 'bg-white/90 backdrop-blur-sm border-purple-200'
      }`}>
        <div className="flex items-start justify-between">
          <div>
            <p className={`text-xs md:text-sm font-semibold ${highlight ? 'text-white/90' : 'text-gray-600'}`}>
              {title}
            </p>
            <p className={`text-2xl md:text-4xl font-bold mt-1 md:mt-2 ${highlight ? 'text-white' : 'text-gray-900'}`}>
              {value}
            </p>
            {subtitle && (
              <p className={`text-xs md:text-sm mt-1 ${highlight ? 'text-white/80' : 'text-gray-500'}`}>
                {subtitle}
              </p>
            )}
          </div>
          {icon && (
            <div className={`p-2 md:p-3 rounded-xl ${highlight ? 'bg-white/20' : selectedColor.iconBg} animate-float`}>
              {icon === 'trophy' ? (
                <Trophy className={`w-4 h-4 md:w-6 md:h-6 ${highlight ? 'text-white' : selectedColor.iconColor}`} />
              ) : (
                <TrendingUp className={`w-4 h-4 md:w-6 md:h-6 ${highlight ? 'text-white' : selectedColor.iconColor}`} />
              )}
            </div>
          )}
        </div>
      </div>
      {showHover && hoverContent && hoverContent}
    </div>
  );
}
