import { Container, Box } from '@mui/material';
import Column from '../components/Column';
import TaskCard from '../components/TaskCard';

const mockTasks = [
  { id: 1, title: 'отпраздновать', status: 0 },
  { id: 2, title: 'Покушать', status: 0 },
  { id: 3, title: 'желательно сделать дз по разработке', status: 1 },
  { id: 4, title: 'Поиграть в REPO с Дашей и Ульяной', status: 2 },
];

const BoardPage = () => {
  const tasksByStatus = {
    0: mockTasks.filter(task => task.status === 0),
    1: mockTasks.filter(task => task.status === 1),
    2: mockTasks.filter(task => task.status === 2),
  };

  return (
    <Container style={{ marginTop: 32 }}>
      <Box style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        <Box style={{ flex: 1, minWidth: 280 }}>
          <Column title="Надо">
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