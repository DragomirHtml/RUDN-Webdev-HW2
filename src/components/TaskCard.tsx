import { Card, CardContent, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

interface TaskCardProps {
  id: number;
  title: string;
}

const TaskCard = ({ id, title }: TaskCardProps) => {
  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          № {id}
        </Typography>
        <Typography variant="subtitle1">
          <Link to={`/task/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            {title}
          </Link>
        </Typography>
      </CardContent>
    </Card>
  );
};

export default TaskCard;