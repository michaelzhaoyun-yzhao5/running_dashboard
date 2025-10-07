import { useState } from 'react';
import { X } from 'lucide-react';
import { supabase, Run } from '../lib/supabase';

interface EditRunFormProps {
  run: Run;
  memberName: string;
  onClose: () => void;
  onUpdated: () => void;
}

export function EditRunForm({ run, memberName, onClose, onUpdated }: EditRunFormProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    distance_km: run.distance_km.toString(),
    run_date: run.run_date,
    time_of_day: (run.time_of_day || 'am') as 'am' | 'pm'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase
        .from('runs')
        .update({
          distance_km: parseFloat(formData.distance_km),
          run_date: formData.run_date,
          time_of_day: formData.time_of_day
        })
        .eq('id', run.id);

      if (error) throw error;

      onUpdated();
      onClose();
    } catch (error) {
      console.error('Error updating run:', error);
      alert('Failed to update run. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this run?')) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from('runs')
        .delete()
        .eq('id', run.id);

      if (error) throw error;

      onUpdated();
      onClose();
    } catch (error) {
      console.error('Error deleting run:', error);
      alert('Failed to delete run. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl max-w-md w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Edit Run</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">Runner</p>
          <p className="font-semibold text-gray-900">{memberName}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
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
              onClick={handleDelete}
              disabled={loading}
              className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors font-medium disabled:opacity-50"
            >
              Delete
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
