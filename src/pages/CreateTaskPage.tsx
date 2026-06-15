import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, TextField, Button, Typography, Box } from '@mui/material';
import { useQueryClient, useMutation } from '@tanstack/react-query';
import type { Task } from '../hooks/useTasks';

const CreateTaskPage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const mutation = useMutation({
    mutationFn: async (newTask: Omit<Task, 'id'>) => {
      const tasks = queryClient.getQueryData<Task[]>(['tasks']) || [];
      const maxId = tasks.reduce((max, t) => Math.max(max, t.id), 0);
      return {
        id: maxId + 1,
        ...newTask,
      };
    },
    onSuccess: (newTask) => {
      queryClient.setQueryData<Task[]>(['tasks'], (old = []) => [...old, newTask]);
      navigate('/');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    mutation.mutate({
      title: title.trim(),
      description: description.trim(),
      status: 0,
      createdAt: new Date(),
    });
  };

  return (
    <Container style={{ marginTop: 32, maxWidth: 600 }}>
      <Typography variant="h4" gutterBottom>
        Создать задачу
      </Typography>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Название"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          margin="normal"
        />
        <TextField
          fullWidth
          label="Описание"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          multiline
          rows={4}
          margin="normal"
        />
        <Box style={{ marginTop: 24 }}>
          <Button type="submit" variant="contained" disabled={mutation.isPending}>
            {mutation.isPending ? 'Создание...' : 'Создать'}
          </Button>
        </Box>
      </form>
    </Container>
  );
};

export default CreateTaskPage;