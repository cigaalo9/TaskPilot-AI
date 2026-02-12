import { Calendar, MoreVertical, Trash2, Edit } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { formatDate, getPriorityColor, getStatusColor, isOverdue } from '../../utils/helpers';
import { useState } from 'react';

export function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const [showMenu, setShowMenu] = useState(false);

  const priorityColor = getPriorityColor(task.priority);
  const statusColor = getStatusColor(task.status);
  const overdue = isOverdue(task.due_date, task.status);

  return (
    <Card hover className="relative">
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-base font-semibold text-dark-900 mb-1">
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-dark-600 line-clamp-2">
                {task.description}
              </p>
            )}
          </div>

          {/* Menu */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-1 hover:bg-dark-100 rounded transition-colors"
            >
              <MoreVertical className="w-4 h-4 text-dark-400" />
            </button>

            {showMenu && (
              <div className="absolute right-0 mt-1 w-40 bg-white rounded-lg shadow-lg border border-dark-200 py-1 z-10">
                <button
                  onClick={() => {
                    onEdit(task);
                    setShowMenu(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-dark-700 hover:bg-dark-50 flex items-center space-x-2"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => {
                    onDelete(task.id);
                    setShowMenu(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Badges */}
        <div className="flex items-center space-x-2 mb-3">
          <span className={`px-2 py-0.5 rounded text-xs font-medium border ${statusColor}`}>
            {task.status}
          </span>
          <span className={`px-2 py-0.5 rounded text-xs font-medium border ${priorityColor}`}>
            {task.priority}
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs text-dark-500">
          <div className="flex items-center space-x-1">
            <Calendar className="w-3.5 h-3.5" />
            <span className={overdue ? 'text-red-600 font-medium' : ''}>
              {formatDate(task.due_date)}
              {overdue && ' (Overdue)'}
            </span>
          </div>

          {/* Status toggle */}
          {task.status !== 'Completed' && (
            <button
              onClick={() => onStatusChange(task.id, 'Completed')}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Mark complete
            </button>
          )}
        </div>
      </div>
    </Card>
  );
}
