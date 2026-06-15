import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Box, Button, Chip } from '@mui/material';
import { useTask, useUpdateTaskStatus, useDeleteTask } from '../hooks/useTasks';

const TaskDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const task = useTask(Number(id));
  const updateStatus = useUpdateTaskStatus();
  const deleteTask = useDeleteTask();

  if (!task) {
    return (
      <Container style={{ marginTop: 32 }}>
        <Typography>Задача не найдена</Typography>
      </Container>
    );
  }
  const statusText = { 0: 'Надо сделать', 1: 'В работе', 2: 'Готово' }[task.status];
  const handleStatusChange = (newStatus: 0 | 1 | 2) => {
    updateStatus.mutate({ id: task.id, status: newStatus });
  };

  const handleDelete = () => {
    deleteTask.mutate(task.id);
    navigate('/');
  };

  return (
    <Container style={{ marginTop: 32 }}>
      <Typography variant="h4" gutterBottom>
        Задача № {task.id}
      </Typography>
      <Box style={{ marginBottom: 16 }}>
        <Typography variant="h6">Название:</Typography>
        <Typography>{task.title}</Typography>
      </Box>
      <Box style={{ marginBottom: 16 }}>
        <Typography variant="h6">Описание:</Typography>
        <Typography>{task.description || 'Нет описания'}</Typography>
      </Box>
      <Box style={{ marginBottom: 16 }}>
        <Typography variant="h6">Дата создания:</Typography>
        <Typography>{task.createdAt.toLocaleDateString()}</Typography>
      </Box>
      <Box style={{ marginBottom: 16 }}>
        <Typography variant="h6">Статус</Typography>
        <Chip label={statusText} color="primary" />
      </Box>
      <Box style={{ display: 'flex', gap: 16, marginTop: 24 }}>
        {task.status !== 0 && (
          <Button variant="outlined" onClick={() => handleStatusChange(0)}>
            Перевести в «Надо сделать»
          </Button>
        )}
        {task.status !== 1 && (
          <Button variant="outlined" onClick={() => handleStatusChange(1)}>
            Перевести в «В работе»
          </Button>
        )}
        {task.status !== 2 && (
          <Button variant="outlined" onClick={() => handleStatusChange(2)}>
            Перевести в «Готово»
          </Button>
        )}
        <Button variant="contained" color="error" onClick={handleDelete}>
          Удалить
        </Button>
      </Box>
    </Container>
  );
};

export default TaskDetailPage;