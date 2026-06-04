import React, { useState } from 'react';
import {
  Container,
  CircularProgress,
  Typography,
  Alert,
  Box
} from '@mui/material';

import { Input } from './components/Input';
import { Card } from './components/Card';
import { useFetch } from './hooks/useFetch';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const { data, loading, error } = useFetch(searchTerm);

  const handleSearch = (value) => {
    setSearchTerm(value.trim());
  };

  return (
    <Container
      maxWidth={false}
      sx={{
        minHeight: '100vh',
        bgcolor: '#0f141c',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4
      }}
    >
      <Typography
        variant="h3"
        component="h1"
        sx={{
          color: 'white',
          mb: 4,
          fontWeight: 'bold',
          textAlign: 'center'
        }}
      >
        Buscador de Héroes
      </Typography>

      <Input onSearch={handleSearch} />

      {loading && (
        <Box sx={{ display: 'flex', mt: 4 }}>
          <CircularProgress size={60} />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      {data && !loading && !error && (
        <Card hero={data} />
      )}
    </Container>
  );
}

export default App;