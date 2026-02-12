import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { useForm } from '../../hooks/useForm';

export function TaskForm({ initialData, onSubmit, onCancel }) {
  const { values, handleChange, handleSubmit, isSubmitting } = useForm(
    initialData || {
      title: '',
      description: '',
      status: 'Pending',
      priority: 'Medium',
      due_date: '',
    },
    onSubmit
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        name="title"
        label="Task Title"
        value={values.title}
        onChange={handleChange}
        placeholder="Enter task title"
        required
      />

      <div>
        <label className="block text-sm font-medium text-dark-700 mb-1.5">
          Description
        </label>
        <textarea
          name="description"
          value={values.description}
          onChange={handleChange}
          placeholder="Enter task description"
          rows={3}
          className="block w-full rounded-lg border border-dark-300 px-4 py-2.5 text-dark-900 placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dark-700 mb-1.5">
            Status
          </label>
          <select
            name="status"
            value={values.status}
            onChange={handleChange}
            className="block w-full rounded-lg border border-dark-300 px-4 py-2.5 text-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-dark-700 mb-1.5">
            Priority
          </label>
          <select
            name="priority"
            value={values.priority}
            onChange={handleChange}
            className="block w-full rounded-lg border border-dark-300 px-4 py-2.5 text-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="Important">Important</option>
            <option value="High">High</option>
          </select>
        </div>
      </div>

      <Input
        type="date"
        name="due_date"
        label="Due Date"
        value={values.due_date}
        onChange={handleChange}
        required
      />

      <div className="flex justify-end space-x-3 pt-4">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" loading={isSubmitting}>
          {initialData ? 'Update Task' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
}
