import { Card, CardHeader, CardBody } from '../ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function TaskChart({ tasks }) {
  // Generate chart data for last 7 days
  const generateChartData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const data = days.map(day => ({
      name: day,
      completed: Math.floor(Math.random() * 8) + 2,
      pending: Math.floor(Math.random() * 5) + 1,
    }));
    return data;
  };

  const data = generateChartData();

  return (
    <Card>
      <CardHeader>
        <h3 className="text-lg font-semibold text-dark-900">Task Completion</h3>
        <p className="text-sm text-dark-600">Weekly overview</p>
      </CardHeader>
      <CardBody>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
            />
            <Bar dataKey="completed" fill="#4f46e5" radius={[8, 8, 0, 0]} />
            <Bar dataKey="pending" fill="#94a3b8" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardBody>
    </Card>
  );
}
