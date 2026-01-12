// [file name]: components/EditActivityModal.tsx

import React, { useState, useEffect } from 'react';
import { Activity } from ;

interface EditActivityModalProps {
  activity: Activity;
  dayIndex: number;
  activityIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onSave: (dayIndex: number, activityIndex: number, updatedActivity: Activity) => void;
}

const EditActivityModal: React.FC<EditActivityModalProps> = ({
  activity,
  dayIndex,
  activityIndex,
  isOpen,
  onClose,
  onSave
}) => {
  const [editedActivity, setEditedActivity] = useState<Activity>(activity);

  useEffect(() => {
    setEditedActivity(activity);
  }, [activity]);

  const handleChange = (field: keyof Activity, value: string) => {
    setEditedActivity(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(dayIndex, activityIndex, editedActivity);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4 text-teal-700">Edit Activity</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Time
            </label>
            <input
              type="text"
              value={editedActivity.time}
              onChange={(e) => handleChange('time', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={editedActivity.description}
              onChange={(e) => handleChange('description', e.target.value)}
              rows={4}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location (optional)
            </label>
            <input
              type="text"
              value={editedActivity.location || ''}
              onChange={(e) => handleChange('location', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditActivityModal;
