import { Card, CardHeader, CardBody } from '../ui/Card';
import { Calendar, ExternalLink } from 'lucide-react';
import { formatDate, getPriorityColor, getStatusColor } from '../../utils/helpers';
import { useNavigate } from 'react-router-dom';

export function RecentTasks({ tasks }) {
  const navigate = useNavigate();
  const recentTasks = tasks.slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-dark-900">Recent Tasks</h3>
            <p className="text-sm text-dark-600">Latest activity</p>
          </div>
          <button
            onClick={() => navigate('/tasks')}
            className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1"
          >
            <span>View all</span>
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </CardHeader>
      <CardBody className="divide-y divide-dark-100">
        {recentTasks.length === 0 ? (
          <p className="text-center text-dark-500 py-8">No tasks yet</p>
        ) : (
          recentTasks.map((task) => (
            <div key={task.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-dark-900 mb-1">
                    {task.title}
                  </h4>
                  <div className="flex items-center space-x-2 text-xs text-dark-600">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{formatDate(task.due_date)}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium border ${getStatusColor(task.status)}`}>
                    {task.status}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </CardBody>
    </Card>
  );
}
