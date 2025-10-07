import { MemberStats } from '../utils/calculations';
import { PieChart } from 'lucide-react';

interface ContributionChartProps {
  memberStats: MemberStats[];
  viewType: 'weekly' | 'total';
}

export function ContributionChart({ memberStats, viewType }: ContributionChartProps) {
  const total = viewType === 'weekly'
    ? memberStats.reduce((sum, s) => sum + s.currentWeekKm, 0)
    : memberStats.reduce((sum, s) => sum + s.totalKm, 0);

  const contributions = memberStats.map(stat => {
    const value = viewType === 'weekly' ? stat.currentWeekKm : stat.totalKm;
    const percentage = total > 0 ? (value / total) * 100 : 0;
    return {
      name: stat.memberName,
      value,
      percentage
    };
  }).sort((a, b) => b.percentage - a.percentage);

  const colors = [
    { bg: 'bg-pink-500', text: 'text-pink-500', border: 'border-pink-200' },
    { bg: 'bg-purple-500', text: 'text-purple-500', border: 'border-purple-200' },
    { bg: 'bg-blue-500', text: 'text-blue-500', border: 'border-blue-200' },
    { bg: 'bg-orange-500', text: 'text-orange-500', border: 'border-orange-200' },
    { bg: 'bg-cyan-500', text: 'text-cyan-500', border: 'border-cyan-200' }
  ];

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-6 border-2 border-purple-200 transform hover:scale-102 transition-all">
      <div className="flex items-center gap-2 mb-4">
        <PieChart className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
          {viewType === 'weekly' ? 'Weekly' : 'Total'} Contribution
        </h3>
      </div>

      <div className="w-full h-10 bg-gray-100 rounded-full overflow-hidden flex mb-4 border-2 border-purple-100">
        {contributions.map((contrib, idx) => (
          contrib.percentage > 0 && (
            <div
              key={contrib.name}
              className={`${colors[idx % colors.length].bg} transition-all duration-500 hover:opacity-80 cursor-pointer`}
              style={{ width: `${contrib.percentage}%` }}
              title={`${contrib.name}: ${contrib.percentage.toFixed(1)}%`}
            />
          )
        ))}
      </div>

      <div className="space-y-2">
        {contributions.map((contrib, idx) => (
          <div key={contrib.name} className={`flex items-center justify-between p-2 rounded-lg border ${colors[idx % colors.length].border} bg-gradient-to-r from-white to-purple-50 hover:shadow-md transition-all`}>
            <div className="flex items-center gap-3">
              <div className={`w-4 h-4 rounded-full ${colors[idx % colors.length].bg} shadow-md`} />
              <span className="text-sm font-bold text-gray-900">{contrib.name}</span>
            </div>
            <div className="text-right">
              <span className={`text-sm font-bold ${colors[idx % colors.length].text}`}>{contrib.percentage.toFixed(1)}%</span>
              <span className="text-xs text-gray-600 ml-2">({contrib.value.toFixed(1)} km)</span>
            </div>
          </div>
        ))}
      </div>

      {total === 0 && (
        <p className="text-center text-gray-500 py-8">No data available</p>
      )}
    </div>
  );
}
