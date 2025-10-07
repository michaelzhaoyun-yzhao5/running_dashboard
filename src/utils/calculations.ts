import { Run } from '../lib/supabase';

export const CAMPAIGN_START = '2025-10-06';
export const CAMPAIGN_END = '2025-10-24';
export const POINTS_PER_BLOCK = 100;
export const KM_PER_BLOCK = 75;
export const WEEKLY_GOAL_KM = 130;

export interface WeeklyStats {
  weekStart: string;
  weekEnd: string;
  totalKm: number;
  points: number;
}

export interface MemberStats {
  memberId: string;
  memberName: string;
  totalKm: number;
  currentWeekKm: number;
  totalPoints: number;
  weeklyStats: WeeklyStats[];
  runs: Run[];
}

export function toSingaporeTime(date: Date): Date {
  const utcTime = date.getTime();
  const sgOffset = 8 * 60 * 60 * 1000;
  return new Date(utcTime + sgOffset);
}

export function getCurrentSingaporeDate(): Date {
  const now = new Date();
  return toSingaporeTime(now);
}

export function formatDateDMY(date: Date): string {
  const d = toSingaporeTime(date);
  const day = String(d.getUTCDate()).padStart(2, '0');
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const year = d.getUTCFullYear();
  return `${day}/${month}/${year}`;
}

export function getWeekStartDate(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  const weekStart = new Date(d);
  weekStart.setDate(d.getDate() + diff);
  weekStart.setHours(0, 0, 0, 0);
  return weekStart;
}

export function getCurrentWeekStart(): Date {
  const today = getCurrentSingaporeDate();
  const campaignStart = new Date(CAMPAIGN_START);

  if (today < campaignStart) {
    return getWeekStartDate(campaignStart);
  }

  return getWeekStartDate(today);
}

export function getCurrentWeekEnd(): Date {
  return getWeekEndDate(getCurrentWeekStart());
}

export function getWeekEndDate(weekStart: Date): Date {
  const end = new Date(weekStart);
  end.setDate(end.getDate() + 6);
  return end;
}

export function calculateWeeklyPoints(totalKm: number): number {
  return Math.floor(totalKm / KM_PER_BLOCK) * POINTS_PER_BLOCK;
}

export function formatDate(date: Date): string {
  return formatDateDMY(date);
}

export function getWeekNumber(date: Date): number {
  const campaignStart = new Date(CAMPAIGN_START);

  if (date < campaignStart) {
    return 1;
  }

  const weeks = getCompetitionWeeks();
  for (let i = 0; i < weeks.length; i++) {
    if (date >= weeks[i].start && date <= weeks[i].end) {
      return i + 1;
    }
  }
  return 1;
}

export function getCurrentWeekNumber(): number {
  const today = getCurrentSingaporeDate();
  const campaignStart = new Date(CAMPAIGN_START);

  if (today < campaignStart) {
    return 1;
  }

  return getWeekNumber(today);
}

export function getCompetitionWeeks(): { start: Date; end: Date }[] {
  const weeks = [];
  const campaignStart = new Date(CAMPAIGN_START);
  const end = new Date(CAMPAIGN_END);

  let currentWeekStart = getWeekStartDate(campaignStart);

  while (currentWeekStart <= end) {
    const weekEnd = getWeekEndDate(currentWeekStart);
    weeks.push({
      start: new Date(currentWeekStart),
      end: new Date(weekEnd)
    });
    currentWeekStart = new Date(currentWeekStart);
    currentWeekStart.setDate(currentWeekStart.getDate() + 7);
  }

  return weeks;
}

export function calculateTeamWeeklyPoints(runs: Run[]): WeeklyStats[] {
  const weeks = getCompetitionWeeks();

  return weeks.map((week, index) => {
    const weekRuns = runs.filter(run => {
      const runDate = new Date(run.run_date);

      if (index === 0) {
        return runDate <= week.end;
      }

      return runDate >= week.start && runDate <= week.end;
    });

    const totalKm = weekRuns.reduce((sum, run) => sum + Number(run.distance_km), 0);
    const points = calculateWeeklyPoints(totalKm);

    return {
      weekStart: week.start.toISOString().split('T')[0],
      weekEnd: week.end.toISOString().split('T')[0],
      totalKm,
      points
    };
  });
}

export function calculateMemberStats(
  memberId: string,
  memberName: string,
  runs: Run[],
  teamWeeklyStats: WeeklyStats[]
): MemberStats {
  const memberRuns = runs.filter(r => r.team_member_id === memberId);
  const weeks = getCompetitionWeeks();

  const weeklyStats: WeeklyStats[] = weeks.map((week, index) => {
    const weekRuns = memberRuns.filter(run => {
      const runDate = new Date(run.run_date);

      if (index === 0) {
        return runDate <= week.end;
      }

      return runDate >= week.start && runDate <= week.end;
    });

    const totalKm = weekRuns.reduce((sum, run) => sum + Number(run.distance_km), 0);

    return {
      weekStart: week.start.toISOString().split('T')[0],
      weekEnd: week.end.toISOString().split('T')[0],
      totalKm,
      points: teamWeeklyStats[index]?.points || 0
    };
  });

  const totalKm = memberRuns.reduce((sum, run) => sum + Number(run.distance_km), 0);
  const totalPoints = teamWeeklyStats.reduce((sum, week) => sum + week.points, 0);

  const currentWeekStart = getCurrentWeekStart();
  const currentWeekEnd = getCurrentWeekEnd();
  const currentWeekIndex = getWeekNumber(new Date()) - 1;

  const currentWeekRuns = memberRuns.filter(run => {
    const runDate = new Date(run.run_date);

    if (currentWeekIndex === 0) {
      return runDate <= currentWeekEnd;
    }

    return runDate >= currentWeekStart && runDate <= currentWeekEnd;
  });
  const currentWeekKm = currentWeekRuns.reduce((sum, run) => sum + Number(run.distance_km), 0);

  return {
    memberId,
    memberName,
    totalKm,
    currentWeekKm,
    totalPoints,
    weeklyStats,
    runs: memberRuns
  };
}
