import { AppLayout } from '../components/layout/AppLayout';
import { StatsCard } from '../components/dashboard/StatsCard';
import { TaskChart } from '../components/dashboard/TaskChart';
import { RecentTasks } from '../components/dashboard/RecentTasks';
import { useTasks } from '../context/TaskContext';
import { CheckSquare, Clock, AlertCircle, TrendingUp } from 'lucide-react';

export function Dashboard() {
  const { tasks, getTaskStats } = useTasks();
  const stats = getTaskStats();

  return (
    <AppLayout>
      <div className="animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold text-dark-900 mb-2">
            Dashboard
          </h1>
          <p className="text-dark-600">
            Track your productivity and manage tasks efficiently
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Tasks"
            value={stats.total}
            icon={<CheckSquare className="w-6 h-6" />}
            color="primary"
          />
          <StatsCard
            title="Completed"
            value={stats.completed}
            icon={<TrendingUp className="w-6 h-6" />}
            color="success"
            trend={`${stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}% completion rate`}
          />
          <StatsCard
            title="In Progress"
            value={stats.inProgress}
            icon={<Clock className="w-6 h-6" />}
            color="warning"
          />
          <StatsCard
            title="Pending"
            value={stats.pending}
            icon={<AlertCircle className="w-6 h-6" />}
            color="danger"
          />
        </div>

        {/* Chart and Recent Tasks */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TaskChart tasks={tasks} />
          </div>
          <div>
            <RecentTasks tasks={tasks} />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
