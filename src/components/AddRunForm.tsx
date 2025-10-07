import { useState } from 'react';
import { X } from 'lucide-react';
import { supabase, TeamMember } from '../lib/supabase';

interface AddRunFormProps {
  members: TeamMember[];
  onRunAdded: () => void;
  preselectedMemberId?: string;
}

export function AddRunForm({ members, onRunAdded, preselectedMemberId }: AddRunFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    team_member_id: preselectedMemberId || '',
    distance_km: '',
    run_date: new Date().toISOString().split('T')[0],
    time_of_day: 'am' as 'am' | 'pm'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from('runs').insert({
        team_member_id: formData.team_member_id,
        distance_km: parseFloat(formData.distance_km),
        run_date: formData.run_date,
        time_of_day: formData.time_of_day
      });

      if (error) throw error;

      setFormData({
        team_member_id: preselectedMemberId || '',
        distance_km: '',
        run_date: new Date().toISOString().split('T')[0],
        time_of_day: 'am'
      });
      onRunAdded();
    } catch (error) {
      console.error('Error adding run:', error);
      alert('Failed to add run. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={onRunAdded}
    >
      <div
        className="bg-white rounded-lg shadow-xl max-w-md w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Log a Run</h2>
          <button
            type="button"
            onClick={onRunAdded}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Team Member
            </label>
            <select
              required
              value={formData.team_member_id}
              onChange={(e) => setFormData({ ...formData, team_member_id: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="">Select a member</option>
              {members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Distance (km)
            </label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              required
              value={formData.distance_km}
              onChange={(e) => setFormData({ ...formData, distance_km: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              placeholder="10.04"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              required
              value={formData.run_date}
              onChange={(e) => setFormData({ ...formData, run_date: e.target.value })}
              min="2025-10-06"
              max="2025-10-24"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onRunAdded}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Run'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
