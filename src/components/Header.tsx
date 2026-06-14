import { AppBar, Toolbar, Button, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
const Header = () => {
  return (
    <AppBar position="static" style={{ backgroundColor: '#8771ff' }}>
      <Toolbar>
<TaskAltIcon style={{ marginRight: 16, color: 'white' }} />
<Typography variant="h6" style={{ flexGrow: 1 }}>
          Доска для задач
        </Typography>
        <Button color="inherit" component={Link} to="/">
          Колонки
        </Button>
        <Button color="inherit" component={Link} to="/create">
          Создать задачу
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Header;