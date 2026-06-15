import { useQuery } from '@tanstack/react-query';
import { fetchTasks } from '../api/tasksApi';
import type { TaskFromApi } from '../api/tasksApi';

export interface Task {
  id: number;
  title: string;
  description: string;
  createdAt: Date;
  status: 0 | 1 | 2;
}

const transformTask = (apiTask: TaskFromApi): Task => {
  return {
    id: apiTask.id,
    title: apiTask.title,
    description: '',
    createdAt: new Date(),
    status: apiTask.completed ? 2 : 0,
  };
};

export const useTasks = () => {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: async () => {
      const apiTasks = await fetchTasks();
      return apiTasks.map(transformTask);
    },
  });
};