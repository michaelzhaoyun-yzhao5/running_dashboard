import { Run } from '../lib/supabase';
import { WEEKLY_GOAL_KM, getCompetitionWeeks, getCurrentWeekNumber } from '../utils/calculations';
import { Target, Flame, Zap } from 'lucide-react';

interface WeeklyGoalsProps {
  runs: Run[];
}

export function WeeklyGoals({ runs }: WeeklyGoalsProps) {
  const weeks = getCompetitionWeeks().slice(0, 3);
  const currentWeek = getCurrentWeekNumber();

  const weekData = weeks.map((week, idx) => {
    const weekNumber = idx + 1;
    const weekRuns = runs.filter(run => {
      const runDate = new Date(run.run_date);
      return runDate >= week.start && runDate <= week.end;
    });

    const totalKm = weekRuns.reduce((sum, run) => sum + Number(run.distance_km), 0);
    const percentage = Math.min(100, (totalKm / WEEKLY_GOAL_KM) * 100);
    const isCurrentWeek = weekNumber === currentWeek;
    const isPastWeek = weekNumber < currentWeek;
    const achieved = totalKm >= WEEKLY_GOAL_KM;

    return {
      weekNumber,
      totalKm,
      percentage,
      isCurrentWeek,
      isPastWeek,
      achieved,
      weekStart: week.start,
      weekEnd: week.end
    };
  });

  const getWeekColor = (week: typeof weekData[0]) => {
    if (week.achieved) return 'from-emerald-500 to-teal-600';
    if (week.isCurrentWeek) return 'from-orange-500 to-pink-600';
    if (week.isPastWeek) return 'from-gray-400 to-gray-500';
    return 'from-blue-500 to-cyan-600';
  };

  const getWeekBgColor = (week: typeof weekData[0]) => {
    if (week.achieved) return 'bg-emerald-50 border-emerald-200';
    if (week.isCurrentWeek) return 'bg-gradient-to-br from-orange-50 to-pink-50 border-orange-200';
    if (week.isPastWeek) return 'bg-gray-50 border-gray-200';
    return 'bg-blue-50 border-blue-200';
  };

  const getWeekIcon = (week: typeof weekData[0]) => {
    if (week.achieved) return <Target className="w-5 h-5 text-emerald-600" />;
    if (week.isCurrentWeek) return <Flame className="w-5 h-5 text-orange-600 animate-pulse" />;
    return <Zap className="w-5 h-5 text-blue-600" />;
  };

  return (
    <div className="space-y-3 md:space-y-4">
      <div className="flex items-center gap-2 mb-3 md:mb-4">
        <Target className="w-5 h-5 md:w-6 md:h-6 text-emerald-600" />
        <h2 className="text-lg md:text-xl font-bold text-gray-900">Weekly Team Goals</h2>
      </div>

      {weekData.map((week) => (
        <div
          key={week.weekNumber}
          className={`rounded-lg border-2 p-3 md:p-4 transition-all duration-300 ${getWeekBgColor(week)} ${
            week.isCurrentWeek ? 'shadow-lg transform scale-105' : ''
          }`}
        >
          <div className="flex items-center justify-between mb-2 md:mb-3">
            <div className="flex items-center gap-1.5 md:gap-2">
              {getWeekIcon(week)}
              <h3 className="text-sm md:text-base font-bold text-gray-900">
                Week {week.weekNumber}
                {week.isCurrentWeek && (
                  <span className="ml-1 md:ml-2 text-[10px] md:text-xs bg-orange-500 text-white px-1.5 md:px-2 py-0.5 md:py-1 rounded-full animate-pulse">
                    Active
                  </span>
                )}
                {week.achieved && (
                  <span className="ml-1 md:ml-2 text-[10px] md:text-xs bg-emerald-500 text-white px-1.5 md:px-2 py-0.5 md:py-1 rounded-full">
                    Achieved!
                  </span>
                )}
              </h3>
            </div>
            <span className="text-xs md:text-sm font-semibold text-gray-600">
              {week.totalKm.toFixed(2)} / {WEEKLY_GOAL_KM} km
            </span>
          </div>

          <div className="relative w-full h-5 md:h-6 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`absolute top-0 left-0 h-full bg-gradient-to-r ${getWeekColor(week)} transition-all duration-500 flex items-center justify-center`}
              style={{ width: `${week.percentage}%` }}
            >
              {week.percentage > 15 && (
                <span className="text-white text-[10px] md:text-xs font-bold">
                  {week.percentage.toFixed(0)}%
                </span>
              )}
            </div>
            {week.percentage <= 15 && week.percentage > 0 && (
              <span className="absolute inset-0 flex items-center pl-2 text-gray-600 text-[10px] md:text-xs font-bold">
                {week.percentage.toFixed(0)}%
              </span>
            )}
          </div>

          <p className="text-[10px] md:text-xs text-gray-500 mt-1.5 md:mt-2 text-center">
            {week.achieved ? (
              <span className="text-emerald-600 font-semibold">Goal completed!</span>
            ) : (
              <span>{(WEEKLY_GOAL_KM - week.totalKm).toFixed(2)} km remaining</span>
            )}
          </p>
        </div>
      ))}
    </div>
  );
}
