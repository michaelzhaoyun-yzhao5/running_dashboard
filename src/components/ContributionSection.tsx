import { MemberStats } from '../utils/calculations';
import { Users } from 'lucide-react';

interface ContributionSectionProps {
  memberStats: MemberStats[];
}

export function ContributionSection({ memberStats }: ContributionSectionProps) {
  const totalKm = memberStats.reduce((sum, s) => sum + s.totalKm, 0);
  const weeklyKm = memberStats.reduce((sum, s) => sum + s.currentWeekKm, 0);

  const totalContributions = memberStats.map(stat => {
    const percentage = totalKm > 0 ? (stat.totalKm / totalKm) * 100 : 0;
    return {
      name: stat.memberName,
      value: stat.totalKm,
      percentage
    };
  }).filter(c => c.percentage > 0).sort((a, b) => b.percentage - a.percentage);

  const weeklyContributions = memberStats.map(stat => {
    const percentage = weeklyKm > 0 ? (stat.currentWeekKm / weeklyKm) * 100 : 0;
    return {
      name: stat.memberName,
      value: stat.currentWeekKm,
      percentage
    };
  }).filter(c => c.percentage > 0).sort((a, b) => b.percentage - a.percentage);

  const colors = [
    { main: '#ec4899', light: '#fce7f3' },
    { main: '#a855f7', light: '#f3e8ff' },
    { main: '#3b82f6', light: '#dbeafe' },
    { main: '#f97316', light: '#ffedd5' },
    { main: '#06b6d4', light: '#cffafe' }
  ];

  const createArc = (startAngle: number, endAngle: number, radius: number, centerX: number, centerY: number) => {
    const start = polarToCartesian(centerX, centerY, radius, endAngle);
    const end = polarToCartesian(centerX, centerY, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;

    return [
      `M ${centerX} ${centerY}`,
      `L ${start.x} ${start.y}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
      'Z'
    ].join(' ');
  };

  const polarToCartesian = (cx: number, cy: number, r: number, angle: number) => {
    const radian = (angle * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(radian),
      y: cy + r * Math.sin(radian)
    };
  };

  const renderPieChart = (contributions: typeof totalContributions, total: number, radius: number, centerX: number, centerY: number) => {
    if (total === 0) return null;

    let currentAngle = -90;

    return (
      <svg width={centerX * 2} height={centerY * 2} viewBox={`0 0 ${centerX * 2} ${centerY * 2}`} className="mx-auto">
        {contributions.map((contrib, idx) => {
          const angle = (contrib.percentage / 100) * 360;
          const path = createArc(currentAngle, currentAngle + angle, radius, centerX, centerY);
          const arcData = {
            path,
            color: colors[idx % colors.length],
          };
          currentAngle += angle;

          return (
            <g key={contrib.name}>
              <path
                d={arcData.path}
                fill={arcData.color.light}
                stroke={arcData.color.main}
                strokeWidth="3"
              />
            </g>
          );
        })}
        <circle
          cx={centerX}
          cy={centerY}
          r={radius * 0.5}
          fill="white"
          stroke="#9333ea"
          strokeWidth="2"
        />
        <text
          x={centerX}
          y={centerY - 5}
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-sm md:text-base font-bold fill-purple-600"
        >
          {total.toFixed(2)}
        </text>
        <text
          x={centerX}
          y={centerY + 8}
          textAnchor="middle"
          dominantBaseline="middle"
          className="text-[10px] fill-gray-600"
        >
          km
        </text>
      </svg>
    );
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-4 md:p-6 mb-6 md:mb-8 border-2 border-purple-200">
      <div className="flex items-center gap-2 mb-4 md:mb-6">
        <Users className="w-5 h-5 md:w-6 md:h-6 text-purple-600" />
        <h2 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
          Member Contributions
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        <div>
          <h3 className="text-base md:text-lg font-bold text-purple-700 mb-3 md:mb-4 text-center">Total Distance</h3>
          <div className="flex flex-col items-center">
            {renderPieChart(totalContributions, totalKm, 70, 100, 100)}
            <div className="mt-4 space-y-2 w-full max-w-xs">
              {totalContributions.map((contrib, idx) => (
                <div key={contrib.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: colors[idx % colors.length].main }}
                    />
                    <span className="font-semibold text-gray-900">{contrib.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-purple-600">
                      {contrib.percentage.toFixed(2)}%
                    </span>
                    <span className="text-xs text-gray-500 ml-1">
                      ({contrib.value.toFixed(2)} km)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-base md:text-lg font-bold text-purple-700 mb-3 md:mb-4 text-center">This Week</h3>
          <div className="flex flex-col items-center">
            {renderPieChart(weeklyContributions, weeklyKm, 70, 100, 100)}
            <div className="mt-4 space-y-2 w-full max-w-xs">
              {weeklyContributions.map((contrib, idx) => (
                <div key={contrib.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: colors[idx % colors.length].main }}
                    />
                    <span className="font-semibold text-gray-900">{contrib.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-purple-600">
                      {contrib.percentage.toFixed(2)}%
                    </span>
                    <span className="text-xs text-gray-500 ml-1">
                      ({contrib.value.toFixed(2)} km)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
