import { MemberStats } from '../utils/calculations';

interface HoverPieChartProps {
  memberStats: MemberStats[];
  viewType: 'weekly' | 'total';
}

export function HoverPieChart({ memberStats, viewType }: HoverPieChartProps) {
  const total = viewType === 'weekly'
    ? memberStats.reduce((sum, s) => sum + s.currentWeekKm, 0)
    : memberStats.reduce((sum, s) => sum + s.totalKm, 0);

  if (total === 0) return null;

  const contributions = memberStats.map(stat => {
    const value = viewType === 'weekly' ? stat.currentWeekKm : stat.totalKm;
    const percentage = total > 0 ? (value / total) * 100 : 0;
    return {
      name: stat.memberName,
      value,
      percentage
    };
  }).filter(c => c.percentage > 0).sort((a, b) => b.percentage - a.percentage);

  const colors = [
    { stroke: '#ec4899', fill: '#fce7f3' },
    { stroke: '#a855f7', fill: '#f3e8ff' },
    { stroke: '#3b82f6', fill: '#dbeafe' },
    { stroke: '#f97316', fill: '#ffedd5' },
    { stroke: '#06b6d4', fill: '#cffafe' }
  ];

  let currentAngle = -90;
  const radius = 60;
  const centerX = 80;
  const centerY = 80;

  const createArc = (startAngle: number, endAngle: number) => {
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

  return (
    <div className="absolute left-full ml-4 top-0 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl p-6 border-2 border-purple-300 z-50 min-w-[350px]">
      <h4 className="text-sm font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-4">
        {viewType === 'weekly' ? 'Weekly' : 'Total'} Contribution Breakdown
      </h4>

      <div className="flex items-start gap-6">
        <svg width="160" height="160" viewBox="0 0 160 160">
          {contributions.map((contrib, idx) => {
            const angle = (contrib.percentage / 100) * 360;
            const path = createArc(currentAngle, currentAngle + angle);
            const arcData = {
              path,
              color: colors[idx % colors.length],
              startAngle: currentAngle,
              endAngle: currentAngle + angle
            };
            currentAngle += angle;

            return (
              <g key={contrib.name}>
                <path
                  d={arcData.path}
                  fill={arcData.color.fill}
                  stroke={arcData.color.stroke}
                  strokeWidth="2"
                  className="hover:opacity-70 transition-opacity cursor-pointer"
                />
              </g>
            );
          })}
          <circle
            cx={centerX}
            cy={centerY}
            r={30}
            fill="white"
            stroke="#9333ea"
            strokeWidth="2"
          />
          <text
            x={centerX}
            y={centerY}
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-xs font-bold fill-purple-600"
          >
            {total.toFixed(2)}
          </text>
          <text
            x={centerX}
            y={centerY + 12}
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-[8px] fill-gray-600"
          >
            km
          </text>
        </svg>

        <div className="flex-1 space-y-2">
          {contributions.map((contrib, idx) => (
            <div key={contrib.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: colors[idx % colors.length].stroke }}
                />
                <span className="text-xs font-semibold text-gray-900">{contrib.name}</span>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-purple-600">
                  {contrib.percentage.toFixed(2)}%
                </span>
                <span className="text-[10px] text-gray-500 ml-1">
                  ({contrib.value.toFixed(2)} km)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
