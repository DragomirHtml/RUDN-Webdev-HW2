import axios from 'axios';

export interface TaskFromApi {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export const fetchTasks = async (): Promise<TaskFromApi[]> => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/todos');
  return response.data;
};