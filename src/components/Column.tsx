import { Paper, Typography, Box } from '@mui/material';

interface ColumnProps {
  title: string;
  children: React.ReactNode;
}

const Column = ({ title, children }: ColumnProps) => {
  return (
    <Paper style={{ padding: 16, minWidth: 280, backgroundColor: '#c0b7ff' }}>
      <Typography variant="h6" align="center" gutterBottom>
        {title}
      </Typography>
      <Box style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {children}
      </Box>
    </Paper>
  );
};

export default Column;