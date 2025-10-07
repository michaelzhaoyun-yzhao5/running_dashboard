import { useState } from 'react';
import { Run, TeamMember, supabase } from '../lib/supabase';
import { CreditCard as Edit2, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { EditRunForm } from './EditRunForm';
import { formatDateDMY } from '../utils/calculations';

interface RunsHistoryProps {
  runs: Run[];
  members: TeamMember[];
  onRunUpdated: () => void;
}

type SortField = 'date' | 'member' | 'distance';
type SortOrder = 'asc' | 'desc';

export function RunsHistory({ runs, members, onRunUpdated }: RunsHistoryProps) {
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [editingRun, setEditingRun] = useState<Run | null>(null);
  const [selectedMember, setSelectedMember] = useState<string>('all');

  const getMemberName = (memberId: string) => {
    return members.find(m => m.id === memberId)?.name || 'Unknown';
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const filteredRuns = selectedMember === 'all'
    ? runs
    : runs.filter(run => run.team_member_id === selectedMember);

  const sortedRuns = [...filteredRuns].sort((a, b) => {
    let comparison = 0;

    switch (sortField) {
      case 'date':
        comparison = new Date(a.run_date).getTime() - new Date(b.run_date).getTime();
        break;
      case 'member':
        comparison = getMemberName(a.team_member_id).localeCompare(getMemberName(b.team_member_id));
        break;
      case 'distance':
        comparison = Number(a.distance_km) - Number(b.distance_km);
        break;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const handleDelete = async (runId: string) => {
    if (!confirm('Are you sure you want to delete this run?')) {
      return;
    }

    const { error } = await supabase
      .from('runs')
      .delete()
      .eq('id', runId);

    if (error) {
      alert('Failed to delete run');
      return;
    }

    onRunUpdated();
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortOrder === 'asc' ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    );
  };

  return (
    <div>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Filter by Member
        </label>
        <select
          value={selectedMember}
          onChange={(e) => setSelectedMember(e.target.value)}
          className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        >
          <option value="all">All Members</option>
          {members.map((member) => (
            <option key={member.id} value={member.id}>
              {member.name}
            </option>
          ))}
        </select>
      </div>
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th
                  className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleSort('date')}
                >
                  <div className="flex items-center gap-2">
                    Date
                    <SortIcon field="date" />
                  </div>
                </th>
                <th
                  className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleSort('member')}
                >
                  <div className="flex items-center gap-2">
                    Member
                    <SortIcon field="member" />
                  </div>
                </th>
                <th
                  className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => handleSort('distance')}
                >
                  <div className="flex items-center gap-2">
                    Distance
                    <SortIcon field="distance" />
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Time
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sortedRuns.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    No runs logged yet
                  </td>
                </tr>
              ) : (
                sortedRuns.map((run) => (
                  <tr key={run.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDateDMY(new Date(run.run_date))}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {getMemberName(run.team_member_id)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {Number(run.distance_km).toFixed(2)} km
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {run.time_of_day ? run.time_of_day.toUpperCase() : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setEditingRun(run)}
                          className="inline-flex items-center gap-1 px-3 py-1 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(run.id)}
                          className="inline-flex items-center gap-1 px-3 py-1 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {editingRun && (
        <EditRunForm
          run={editingRun}
          memberName={getMemberName(editingRun.team_member_id)}
          onClose={() => setEditingRun(null)}
          onUpdated={onRunUpdated}
        />
      )}
    </div>
  );
}
