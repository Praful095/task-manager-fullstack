import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { Task, TaskStats, TaskFilters, PaginationInfo } from '../types';
import { taskAPI } from '../services/api';

interface TaskContextType {
  tasks: Task[];
  currentTask: Task | null;
  stats: TaskStats | null;
  pagination: PaginationInfo | null;
  isLoading: boolean;
  error: string | null;
  fetchTasks: (filters?: TaskFilters) => Promise<void>;
  fetchTask: (id: string) => Promise<void>;
  fetchStats: () => Promise<void>;
  createTask: (taskData: Partial<Task>) => Promise<void>;
  updateTask: (id: string, taskData: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  updateTaskStatus: (id: string, status: string) => Promise<void>;
  setCurrentTask: (task: Task | null) => void;
  clearError: () => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};

interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [stats, setStats] = useState<TaskStats | null>(null);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async (filters: TaskFilters = {}) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const params: Record<string, string | number> = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.search) params.search = filters.search;
      if (filters.sortBy) params.sortBy = filters.sortBy;
      if (filters.order) params.order = filters.order;
      if (filters.page) params.page = filters.page;
      if (filters.limit) params.limit = filters.limit;
      
      const response = await taskAPI.getTasks(params);
      setTasks(response.data.data.tasks);
      setPagination(response.data.pagination);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch tasks');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchTask = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await taskAPI.getTask(id);
      setCurrentTask(response.data.data.task);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch task');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const response = await taskAPI.getStats();
      setStats(response.data.data);
    } catch (err: any) {
      console.error('Failed to fetch stats:', err);
    }
  }, []);

  const createTask = useCallback(async (taskData: Partial<Task>) => {
    setIsLoading(true);
    setError(null);
    
    try {
      await taskAPI.createTask(taskData);
      await fetchTasks();
      await fetchStats();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create task');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchTasks, fetchStats]);

  const updateTask = useCallback(async (id: string, taskData: Partial<Task>) => {
    setIsLoading(true);
    setError(null);
    
    try {
      await taskAPI.updateTask(id, taskData);
      await fetchTasks();
      await fetchStats();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update task');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchTasks, fetchStats]);

  const deleteTask = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      await taskAPI.deleteTask(id);
      await fetchTasks();
      await fetchStats();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete task');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchTasks, fetchStats]);

  const updateTaskStatus = useCallback(async (id: string, status: string) => {
    try {
      await taskAPI.updateStatus(id, status);
      await fetchTasks();
      await fetchStats();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update task status');
      throw err;
    }
  }, [fetchTasks, fetchStats]);

  const clearError = () => setError(null);

  const value: TaskContextType = {
    tasks,
    currentTask,
    stats,
    pagination,
    isLoading,
    error,
    fetchTasks,
    fetchTask,
    fetchStats,
    createTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    setCurrentTask,
    clearError,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};
