import { supabase, isDemoMode } from './supabase';

// Demo tasks for when Supabase is not configured
let demoTasks = [
  {
    id: '1',
    title: 'Design new logo',
    description: 'Create a modern logo for the brand',
    status: 'In Progress',
    priority: 'High',
    due_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    user_id: 'demo-user-123'
  },
  {
    id: '2',
    title: 'Prepare presentation',
    description: 'Quarterly review slides',
    status: 'Completed',
    priority: 'Medium',
    due_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    user_id: 'demo-user-123'
  },
  {
    id: '3',
    title: 'Fix login issue',
    description: 'Debug authentication flow',
    status: 'In Progress',
    priority: 'Important',
    due_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    user_id: 'demo-user-123'
  },
  {
    id: '4',
    title: 'Update website',
    description: 'Refresh homepage content',
    status: 'Pending',
    priority: 'Low',
    due_date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    user_id: 'demo-user-123'
  },
];

export const taskService = {
  // Get all tasks for current user
  async getAllTasks(userId) {
    if (isDemoMode) {
      return { data: demoTasks, error: null };
    }

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    return { data, error };
  },

  // Get single task
  async getTask(taskId) {
    if (isDemoMode) {
      const task = demoTasks.find(t => t.id === taskId);
      return { data: task, error: task ? null : new Error('Task not found') };
    }

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('id', taskId)
      .single();

    return { data, error };
  },

  // Create new task
  async createTask(taskData) {
    if (isDemoMode) {
      const newTask = {
        ...taskData,
        id: String(Date.now()),
        created_at: new Date().toISOString(),
      };
      demoTasks = [newTask, ...demoTasks];
      return { data: newTask, error: null };
    }

    const { data, error } = await supabase
      .from('tasks')
      .insert([taskData])
      .select()
      .single();

    return { data, error };
  },

  // Update task
  async updateTask(taskId, updates) {
    if (isDemoMode) {
      const index = demoTasks.findIndex(t => t.id === taskId);
      if (index !== -1) {
        demoTasks[index] = { ...demoTasks[index], ...updates };
        return { data: demoTasks[index], error: null };
      }
      return { data: null, error: new Error('Task not found') };
    }

    const { data, error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', taskId)
      .select()
      .single();

    return { data, error };
  },

  // Delete task
  async deleteTask(taskId) {
    if (isDemoMode) {
      demoTasks = demoTasks.filter(t => t.id !== taskId);
      return { error: null };
    }

    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', taskId);

    return { error };
  },

  // Get tasks by status
  async getTasksByStatus(userId, status) {
    if (isDemoMode) {
      const filtered = demoTasks.filter(t => t.status === status);
      return { data: filtered, error: null };
    }

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', userId)
      .eq('status', status)
      .order('created_at', { ascending: false });

    return { data, error };
  },

  // Get tasks by priority
  async getTasksByPriority(userId, priority) {
    if (isDemoMode) {
      const filtered = demoTasks.filter(t => t.priority === priority);
      return { data: filtered, error: null };
    }

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', userId)
      .eq('priority', priority)
      .order('created_at', { ascending: false });

    return { data, error };
  },
};
