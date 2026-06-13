import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/Layout';
import BoardPage from './pages/BoardPage';
import CreateTaskPage from './pages/CreateTaskPage';
import TaskDetailPage from './pages/TaskDetailPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: BoardPage },
      { path: 'create', Component: CreateTaskPage },
      { path: 'task/:id', Component: TaskDetailPage },
    ],
  },
]);
