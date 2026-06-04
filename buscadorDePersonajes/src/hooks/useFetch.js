import { useState, useEffect } from 'react';

export const useFetch = (searchTerm) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!searchTerm) return;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      setData(null);

      try {
        // Buscar por ID
        if (!isNaN(searchTerm)) {
          const response = await fetch(
            `https://akabab.github.io/superhero-api/api/id/${searchTerm}.json`
          );

          if (!response.ok) {
            throw new Error('Héroe no encontrado');
          }

          const hero = await response.json();
          setData(hero);
        }

        // Buscar por nombre
        else {
          const response = await fetch(
            'https://akabab.github.io/superhero-api/api/all.json'
          );

          if (!response.ok) {
            throw new Error('Error al obtener los héroes');
          }

          const heroes = await response.json();

          const hero = heroes.find(
            h =>
              h.name.toLowerCase() ===
              searchTerm.toLowerCase()
          );

          if (!hero) {
            throw new Error('Héroe no encontrado');
          }

          setData(hero);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [searchTerm]);

  return { data, loading, error };
};