import { createContext, useContext, useReducer, useEffect } from 'react';
import { taskService } from '../services/taskService';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const TaskContext = createContext();

// Action types
const TASK_ACTIONS = {
  SET_TASKS: 'SET_TASKS',
  ADD_TASK: 'ADD_TASK',
  UPDATE_TASK: 'UPDATE_TASK',
  DELETE_TASK: 'DELETE_TASK',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_FILTER: 'SET_FILTER',
};

// Initial state
const initialState = {
  tasks: [],
  loading: false,
  error: null,
  filter: {
    status: 'All',
    priority: 'All',
    sortBy: 'created_at',
  },
};

// Reducer
function taskReducer(state, action) {
  switch (action.type) {
    case TASK_ACTIONS.SET_TASKS:
      return {
        ...state,
        tasks: action.payload,
        loading: false,
        error: null,
      };
    case TASK_ACTIONS.ADD_TASK:
      return {
        ...state,
        tasks: [action.payload, ...state.tasks],
        loading: false,
      };
    case TASK_ACTIONS.UPDATE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? action.payload : task
        ),
        loading: false,
      };
    case TASK_ACTIONS.DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
        loading: false,
      };
    case TASK_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };
    case TASK_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    case TASK_ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: { ...state.filter, ...action.payload },
      };
    default:
      return state;
  }
}

// Provider component
export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchTasks();
    }
  }, [user]);

  async function fetchTasks() {
    dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: true });
    
    try {
      const { data, error } = await taskService.getAllTasks(user.id);
      
      if (error) throw error;
      
      dispatch({ type: TASK_ACTIONS.SET_TASKS, payload: data || [] });
    } catch (error) {
      dispatch({ type: TASK_ACTIONS.SET_ERROR, payload: error.message });
      toast.error('Failed to load tasks');
    }
  }

  async function createTask(taskData) {
    dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: true });
    
    try {
      const newTask = {
        ...taskData,
        user_id: user.id,
      };
      
      const { data, error } = await taskService.createTask(newTask);
      
      if (error) throw error;
      
      dispatch({ type: TASK_ACTIONS.ADD_TASK, payload: data });
      toast.success('Task created successfully!');
      return { success: true, data };
    } catch (error) {
      dispatch({ type: TASK_ACTIONS.SET_ERROR, payload: error.message });
      toast.error('Failed to create task');
      return { success: false, error: error.message };
    }
  }

  async function updateTask(taskId, updates) {
    dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: true });
    
    try {
      const { data, error } = await taskService.updateTask(taskId, updates);
      
      if (error) throw error;
      
      dispatch({ type: TASK_ACTIONS.UPDATE_TASK, payload: data });
      toast.success('Task updated successfully!');
      return { success: true, data };
    } catch (error) {
      dispatch({ type: TASK_ACTIONS.SET_ERROR, payload: error.message });
      toast.error('Failed to update task');
      return { success: false, error: error.message };
    }
  }

  async function deleteTask(taskId) {
    dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: true });
    
    try {
      const { error } = await taskService.deleteTask(taskId);
      
      if (error) throw error;
      
      dispatch({ type: TASK_ACTIONS.DELETE_TASK, payload: taskId });
      toast.success('Task deleted successfully!');
      return { success: true };
    } catch (error) {
      dispatch({ type: TASK_ACTIONS.SET_ERROR, payload: error.message });
      toast.error('Failed to delete task');
      return { success: false, error: error.message };
    }
  }

  function setFilter(filterUpdates) {
    dispatch({ type: TASK_ACTIONS.SET_FILTER, payload: filterUpdates });
  }

  // Get filtered tasks
  const getFilteredTasks = () => {
    let filtered = [...state.tasks];

    if (state.filter.status !== 'All') {
      filtered = filtered.filter(task => task.status === state.filter.status);
    }

    if (state.filter.priority !== 'All') {
      filtered = filtered.filter(task => task.priority === state.filter.priority);
    }

    return filtered;
  };

  // Get task statistics
  const getTaskStats = () => {
    const total = state.tasks.length;
    const completed = state.tasks.filter(t => t.status === 'Completed').length;
    const pending = state.tasks.filter(t => t.status === 'Pending').length;
    const inProgress = state.tasks.filter(t => t.status === 'In Progress').length;

    return {
      total,
      completed,
      pending,
      inProgress,
    };
  };

  const value = {
    tasks: state.tasks,
    loading: state.loading,
    error: state.error,
    filter: state.filter,
    createTask,
    updateTask,
    deleteTask,
    setFilter,
    getFilteredTasks,
    getTaskStats,
    refreshTasks: fetchTasks,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

// Custom hook
export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within TaskProvider');
  }
  return context;
}
