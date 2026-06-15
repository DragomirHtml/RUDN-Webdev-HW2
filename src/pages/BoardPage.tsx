import { Container, Box, CircularProgress, Typography } from '@mui/material';
import Column from '../components/Column';
import TaskCard from '../components/TaskCard';
import { useTasks } from '../hooks/useTasks';

const BoardPage = () => {
  const { data: tasks, isLoading, isError } = useTasks();

  if (isLoading) {
    return (
      <Container style={{ marginTop: 32, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  } if (isError) {
    return (
      <Container style={{ marginTop: 32, textAlign: 'center' }}>
        <Typography color="error">ошибка загрузки задач</Typography>
      </Container>
    );
  }
  const tasksByStatus = {
    0: tasks?.filter(task => task.status === 0) ?? [],
    1: tasks?.filter(task => task.status === 1) ?? [],
    2: tasks?.filter(task => task.status === 2) ?? [],
  };

  return (
    <Container style={{ marginTop: 32 }}>
      <Box style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        <Box style={{ flex: 1, minWidth: 280 }}>
          <Column title="Надо сделать">
            {tasksByStatus[0].map(task => (
              <TaskCard key={task.id} id={task.id} title={task.title} />
            ))}
          </Column>
        </Box>
        <Box style={{ flex: 1, minWidth: 280 }}>
          <Column title="В работе">
            {tasksByStatus[1].map(task => (
              <TaskCard key={task.id} id={task.id} title={task.title} />
            ))}
          </Column>
        </Box>
        <Box style={{ flex: 1, minWidth: 280 }}>
          <Column title="Готово">
            {tasksByStatus[2].map(task => (
              <TaskCard key={task.id} id={task.id} title={task.title} />
            ))}
          </Column>
        </Box>
      </Box>
    </Container>
  );
};
export default BoardPage;