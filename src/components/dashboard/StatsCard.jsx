import { Card } from '../ui/Card';

export function StatsCard({ title, value, icon, color = 'primary', trend }) {
  const colors = {
    primary: 'bg-primary-100 text-primary-600',
    success: 'bg-green-100 text-green-600',
    warning: 'bg-yellow-100 text-yellow-600',
    danger: 'bg-red-100 text-red-600',
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-dark-600 mb-1">{title}</p>
            <p className="text-3xl font-display font-bold text-dark-900">{value}</p>
            {trend && (
              <p className="text-xs text-dark-500 mt-2">{trend}</p>
            )}
          </div>
          <div className={`w-12 h-12 rounded-lg ${colors[color]} flex items-center justify-center`}>
            {icon}
          </div>
        </div>
      </div>
    </Card>
  );
}
