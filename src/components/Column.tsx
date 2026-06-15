import { Paper, Typography, Box } from '@mui/material';

interface ColumnProps {
  title: string;
  children: React.ReactNode;
}

const Column = ({ title, children }: ColumnProps) => {
  return (
    <Paper style={{ padding: 16, minWidth: 280, backgroundColor: '#e0e9ff' }}>
  <Typography variant="h6" align="center" gutterBottom style={{ color: '#ffffff', backgroundColor: '#8ea8ff', padding: '8px 0', borderRadius: 8 }}>
    {title}
  </Typography>
  <Box style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    {children}
  </Box>
</Paper>
  );
};

export default Column;