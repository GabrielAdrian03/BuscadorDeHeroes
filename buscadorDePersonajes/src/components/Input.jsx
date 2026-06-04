import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';

export const Input = ({ onSearch }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;
    onSearch(inputValue.trim()); // Pasa el parámetro al padre (App)
  };

  return (
    <Box 
      component="form" 
      onSubmit={handleSubmit} 
      sx={{ display: 'flex', gap: 2, mb: 4, width: '100%', maxWidth: 500 }}
    >
      <TextField
        label="Superhéroe"
        variant="outlined"
        placeholder="Ej: Batman o 110"
        fullWidth
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        sx={{ input: { color: 'white' }, label: { color: '#90caf9' } }}
      />
      <Button 
        type="submit" 
        variant="contained" 
        color="primary"
        sx={{ px: 4 }}
      >
        Buscar
      </Button>
    </Box>
  );
};
