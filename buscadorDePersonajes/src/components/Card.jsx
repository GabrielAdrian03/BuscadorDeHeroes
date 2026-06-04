import React from 'react';
import { Card as MuiCard, CardContent, CardMedia, Typography, Box } from '@mui/material';

export const Card = ({ hero, urlActual }) => {
  let character = null;

  if (Array.isArray(hero)) {
    // Extrae el término de búsqueda oculto en los parámetros de la URL para saber qué filtrar
    const searchParam = new URL(urlActual).searchParams.get("search");
    character = hero.find(h => h.name.toLowerCase().includes(searchParam));
  } else {
    // Si se busca por ID, la API devuelve el objeto directamente
    character = hero;
  }

  if (!character) {
    return (
      <Box sx={{ mt: 4, color: 'orange', fontWeight: 'bold' }}>
        Personaje no encontrado en los registros.
      </Box>
    );
  }

  return (
    <MuiCard sx={{ maxWidth: 345, width: '100%', bgcolor: '#1e1e1e', color: 'white', borderRadius: 2, mt: 4 }}>
      <CardMedia
        component="img"
        height="380"
        image={character.images?.md}
        alt={character.name}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ textAlign: 'center' }}>
        <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', textTransform: 'uppercase', mb: 1 }}>
          {character.name}
        </Typography>
        <Box sx={{ textAlign: 'left', mt: 2 }}>
          <Typography variant="body2" color="gray">
            <strong>Nombre Real:</strong> {character.biography?.fullName || 'Desconocido'}
          </Typography>
          <Typography variant="body2" color="gray" sx={{ mt: 0.5 }}>
            <strong>Inteligencia:</strong> {character.powerstats?.intelligence || '??'}%
          </Typography>
          <Typography variant="body2" color="gray" sx={{ mt: 0.5 }}>
            <strong>Combate:</strong> {character.powerstats?.combat || '??'}%
          </Typography>
          <Typography variant="body2" color="gray" sx={{ mt: 0.5 }}>
            <strong>Bando:</strong> {character.biography?.alignment === 'good' ? 'Héroe' : 'Villano'}
          </Typography>
        </Box>
      </CardContent>
    </MuiCard>
  );
};
