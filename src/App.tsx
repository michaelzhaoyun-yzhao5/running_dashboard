import { useEffect, useState } from 'react';
import { supabase, TeamMember, Run } from './lib/supabase';
import { calculateMemberStats, calculateTeamWeeklyPoints, MemberStats, CAMPAIGN_START, CAMPAIGN_END, KM_PER_BLOCK, WEEKLY_GOAL_KM } from './utils/calculations';
import { StatsCard } from './components/StatsCard';
import { MemberRow } from './components/MemberRow';
import { AddRunForm } from './components/AddRunForm';
import { RunsHistory } from './components/RunsHistory';
import { WeeklyGoals } from './components/WeeklyGoals';
import { HoverPieChart } from './components/HoverPieChart';
import { ContributionSection } from './components/ContributionSection';
import { Trophy, Calendar, BarChart3, History, Sparkles } from 'lucide-react';

type TabType = 'dashboard' | 'history';

function App() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [runs, setRuns] = useState<Run[]>([]);
  const [loading, setLoading] = useState(true);
  const [memberStats, setMemberStats] = useState<MemberStats[]>([]);
  const [selectedMemberId, setSelectedMemberId] = useState<string | undefined>();
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');

  const loadData = async () => {
    try {
      const { data: membersData, error: membersError } = await supabase
        .from('team_members')
        .select('*')
        .order('name');

      const { data: runsData, error: runsError } = await supabase
        .from('runs')
        .select('*')
        .order('run_date', { ascending: false });

      if (membersError) {
        console.error('Members error:', membersError);
        throw membersError;
      }
      if (runsError) {
        console.error('Runs error:', runsError);
        throw runsError;
      }

      setMembers(membersData || []);
      setRuns(runsData || []);
    } catch (error) {
      console.error('Error loading data:', error);
      alert('Failed to load data. Please check your internet connection and refresh the page.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (members.length > 0) {
      const teamWeeklyStats = calculateTeamWeeklyPoints(runs);
      const stats = members.map(member =>
        calculateMemberStats(member.id, member.name, runs, teamWeeklyStats)
      );
      stats.sort((a, b) => b.currentWeekKm - a.currentWeekKm);
      setMemberStats(stats);
    }
  }, [members, runs]);

  const handleMemberClick = (memberId: string) => {
    setSelectedMemberId(memberId);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setSelectedMemberId(undefined);
    loadData();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const totalTeamKm = memberStats.reduce((sum, s) => sum + s.totalKm, 0);
  const totalTeamPoints = memberStats.length > 0 ? memberStats[0].totalPoints : 0;
  const currentWeekTeamKm = memberStats.reduce((sum, s) => sum + s.currentWeekKm, 0);
  const kmToNextBlock = KM_PER_BLOCK - (currentWeekTeamKm % KM_PER_BLOCK);
  const weeklyGoalPercentage = Math.min(100, (currentWeekTeamKm / WEEKLY_GOAL_KM) * 100);

  const daysRemaining = Math.max(0, Math.ceil((new Date(CAMPAIGN_END).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)));

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 animate-gradient">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-6 md:py-8 lg:px-8">
        <div className="mb-4 md:mb-6">
          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
            <div className="relative">
              <Trophy className="w-8 h-8 md:w-12 md:h-12 text-yellow-500 animate-bounce-slow" />
              <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-pink-500 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent animate-gradient">
              ECO SPEEDERS
            </h1>
          </div>
          <p className="text-purple-800 text-base md:text-xl font-semibold">
            Run for a good cause
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-2 md:mt-3 text-xs md:text-sm text-purple-700">
            <div className="flex items-center gap-1 md:gap-2">
              <Calendar className="w-3 h-3 md:w-4 md:h-4" />
              <span className="font-medium">{CAMPAIGN_START} to {CAMPAIGN_END}</span>
            </div>
            <span className="px-3 md:px-4 py-1 bg-gradient-to-r from-orange-400 to-pink-500 text-white rounded-full font-bold shadow-lg animate-pulse">
              {daysRemaining} days left
            </span>
          </div>
        </div>

        <div className="mb-4 md:mb-6">
          <p className="text-xs md:text-sm font-semibold text-purple-700 mb-2 md:mb-3">Quick Log Run:</p>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {members.map((member) => (
              <button
                key={member.id}
                onClick={() => handleMemberClick(member.id)}
                className="px-4 py-2 md:px-6 md:py-3 text-sm md:text-base bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all border-2 border-white"
              >
                {member.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4 md:mb-8 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-1 inline-flex border-2 border-purple-200">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-1.5 md:gap-2 px-3 py-2 md:px-6 md:py-3 text-sm md:text-base rounded-lg font-semibold transition-all ${
              activeTab === 'dashboard'
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md transform scale-105'
                : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
            }`}
          >
            <BarChart3 className="w-4 h-4 md:w-5 md:h-5" />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-1.5 md:gap-2 px-3 py-2 md:px-6 md:py-3 text-sm md:text-base rounded-lg font-semibold transition-all ${
              activeTab === 'history'
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md transform scale-105'
                : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
            }`}
          >
            <History className="w-4 h-4 md:w-5 md:h-5" />
            Run History
          </button>
        </div>

        {activeTab === 'dashboard' ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 mb-4 md:mb-8">
              <StatsCard
                title="Total Distance"
                value={`${totalTeamKm.toFixed(2)} km`}
                icon="trending"
                highlight
                color="pink"
                hoverContent={<HoverPieChart memberStats={memberStats} viewType="total" />}
              />
              <StatsCard
                title="This Week"
                value={`${currentWeekTeamKm.toFixed(2)} km`}
                icon="trending"
                highlight
                color="purple"
                hoverContent={<HoverPieChart memberStats={memberStats} viewType="weekly" />}
              />
              <StatsCard
                title="Total Points"
                value={totalTeamPoints}
                icon="trophy"
                highlight
                color="blue"
              />
              <StatsCard
                title="Km to Next Block"
                value={`${kmToNextBlock.toFixed(2)} km`}
                icon="trending"
                highlight
                color="orange"
              />
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-4 md:p-6 mb-4 md:mb-8 border-2 border-purple-200">
              <WeeklyGoals runs={runs} />
            </div>

            <ContributionSection memberStats={memberStats} />

            <div className="mb-4 md:mb-8">
              <div className="mb-3 md:mb-4">
                <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Team Leaderboard</h2>
                <p className="text-xs md:text-sm text-purple-700 mt-1 font-medium">Ranked by weekly mileage - Click to log run</p>
              </div>

              <div className="space-y-2 md:space-y-3">
                {memberStats.map((stats) => (
                  <MemberRow
                    key={stats.memberId}
                    stats={stats}
                    onClick={() => handleMemberClick(stats.memberId)}
                  />
                ))}
              </div>
            </div>

            {memberStats.length === 0 && (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No data yet. Click on a member to log a run!</p>
              </div>
            )}
          </>
        ) : (
          <div className="pb-4 md:pb-8">
            <div className="mb-4 md:mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">All Runs</h2>
              <p className="text-xs md:text-sm text-gray-500 mt-1">
                {runs.length} run{runs.length !== 1 ? 's' : ''} logged - Click headers to sort
              </p>
            </div>
            <RunsHistory runs={runs} members={members} onRunUpdated={loadData} />
          </div>
        )}
      </div>

      {showForm && (
        <AddRunForm
          members={members}
          onRunAdded={handleFormClose}
          preselectedMemberId={selectedMemberId}
        />
      )}
    </div>
  );
}

export default App;
