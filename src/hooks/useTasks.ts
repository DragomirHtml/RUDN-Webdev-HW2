import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import axios from 'axios';

export interface Task {
  id: number;
  title: string;
  description: string;
  createdAt: Date;
  status: 0 | 1 | 2;
}

const fetchTasks = async (): Promise<Task[]> => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/todos');
  return response.data.map((apiTask: any) => ({
    id: apiTask.id,
    title: apiTask.title,
    description: '',
    createdAt: new Date(),
    status: apiTask.completed ? 2 : 0,
  }));
};

export const useTasks = () => {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: fetchTasks,
    staleTime: Infinity,
  });
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newTask: Omit<Task, 'id'>) => {
      const tasks = queryClient.getQueryData<Task[]>(['tasks']) || [];
      const maxId = tasks.reduce((max, t) => Math.max(max, t.id), 0);
      return { id: maxId + 1, ...newTask };
    },
    onSuccess: (newTask) => {
      queryClient.setQueryData<Task[]>(['tasks'], (old = []) => [...old, newTask]);
    },
  });
};
export const useTask = (id: number) => {
  const { data: tasks } = useTasks();
  return tasks?.find(task => task.id === id);
};

export const useUpdateTaskStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: number; status: 0 | 1 | 2 }) => {
      return { id, status };
    },
    onSuccess: ({ id, status }) => {
      queryClient.setQueryData<Task[]>(['tasks'], (old = []) =>
        old.map(task => (task.id === id ? { ...task, status } : task))
      );
    },
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      return { id };
    },
    onSuccess: ({ id }) => {
      queryClient.setQueryData<Task[]>(['tasks'], (old = []) => old.filter(task => task.id !== id));
    },
  });
};