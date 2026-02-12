import { useState } from 'react';
import { AppLayout } from '../components/layout/AppLayout';
import { TaskCard } from '../components/tasks/TaskCard';
import { TaskForm } from '../components/tasks/TaskForm';
import { AIAssistant } from '../components/tasks/AIAssistant';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { useTasks } from '../context/TaskContext';
import { Plus, Filter } from 'lucide-react';

export function Tasks() {
  const { tasks, createTask, updateTask, deleteTask, filter, setFilter, getFilteredTasks } = useTasks();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredTasks = getFilteredTasks();

  const handleCreateTask = async (taskData) => {
    await createTask(taskData);
    setShowCreateModal(false);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowEditModal(true);
  };

  const handleUpdateTask = async (taskData) => {
    await updateTask(editingTask.id, taskData);
    setShowEditModal(false);
    setEditingTask(null);
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(taskId);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    await updateTask(taskId, { status: newStatus });
  };

  const handleAITaskSelect = (suggestion) => {
    setEditingTask(suggestion);
    setShowCreateModal(true);
  };

  return (
    <AppLayout>
      <div className="animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-dark-900 mb-2">
              My Tasks
            </h1>
            <p className="text-dark-600">
              {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'} found
            </p>
          </div>
          <Button
            onClick={() => setShowCreateModal(true)}
            icon={<Plus className="w-4 h-4" />}
          >
            Add Task
          </Button>
        </div>

        {/* AI Assistant */}
        <div className="mb-6">
          <AIAssistant onTaskSelect={handleAITaskSelect} />
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              icon={<Filter className="w-4 h-4" />}
            >
              Filters
            </Button>

            {showFilters && (
              <div className="flex items-center space-x-3 animate-slide-down">
                <select
                  value={filter.status}
                  onChange={(e) => setFilter({ status: e.target.value })}
                  className="px-3 py-1.5 text-sm rounded-lg border border-dark-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="All">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                <select
                  value={filter.priority}
                  onChange={(e) => setFilter({ priority: e.target.value })}
                  className="px-3 py-1.5 text-sm rounded-lg border border-dark-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="All">All Priority</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="Important">Important</option>
                  <option value="High">High</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Tasks Grid */}
        {filteredTasks.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-dark-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-dark-400" />
            </div>
            <h3 className="text-lg font-semibold text-dark-900 mb-2">No tasks yet</h3>
            <p className="text-dark-600 mb-4">Create your first task to get started</p>
            <Button onClick={() => setShowCreateModal(true)}>
              Create Task
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}

        {/* Create Modal */}
        <Modal
          isOpen={showCreateModal}
          onClose={() => {
            setShowCreateModal(false);
            setEditingTask(null);
          }}
          title="Create New Task"
        >
          <TaskForm
            initialData={editingTask}
            onSubmit={handleCreateTask}
            onCancel={() => {
              setShowCreateModal(false);
              setEditingTask(null);
            }}
          />
        </Modal>

        {/* Edit Modal */}
        <Modal
          isOpen={showEditModal}
          onClose={() => {
            setShowEditModal(false);
            setEditingTask(null);
          }}
          title="Edit Task"
        >
          <TaskForm
            initialData={editingTask}
            onSubmit={handleUpdateTask}
            onCancel={() => {
              setShowEditModal(false);
              setEditingTask(null);
            }}
          />
        </Modal>
      </div>
    </AppLayout>
  );
}
