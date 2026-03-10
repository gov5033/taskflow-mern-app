import React from 'react';

const TaskList = ({ tasks, onEdit, onDelete, onToggle }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      default:
        return 'Pending';
    }
  };

  const handleToggle = async (taskId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/tasks/${taskId}/toggle`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const updatedTask = await response.json();
        onToggle(updatedTask);
      }
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg">No tasks found</div>
        <div className="text-gray-400 mt-2">Create your first task to get started!</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <div
          key={task._id}
          className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${
            task.status === 'completed' ? 'border-green-500' : 
            task.status === 'in-progress' ? 'border-yellow-500' : 'border-gray-500'
          }`}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={task.status === 'completed'}
                  onChange={() => handleToggle(task._id)}
                  className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                />
                <h3 className={`text-lg font-medium text-gray-900 ${
                  task.status === 'completed' ? 'line-through opacity-60' : ''
                }`}>
                  {task.title}
                </h3>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
                  {getStatusText(task.status)}
                </span>
              </div>
              {task.description && (
                <p className={`mt-2 text-gray-600 ${
                  task.status === 'completed' ? 'line-through opacity-60' : ''
                }`}>
                  {task.description}
                </p>
              )}
              <div className="mt-3 text-sm text-gray-500">
                Created: {new Date(task.createdAt).toLocaleDateString()}
              </div>
            </div>
            <div className="flex space-x-2 ml-4">
              <button
                onClick={() => onEdit(task)}
                className="text-blue-600 hover:text-blue-800 font-medium text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(task._id)}
                className="text-red-600 hover:text-red-800 font-medium text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
