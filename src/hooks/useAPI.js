// Punto 9: Hook personalizado para consumir datos de API

import { useState, useEffect } from 'react';
import axios from 'axios';

/**
 * Hook para consumir datos desde API
 * @param {string} url 
 * @param {object} options
 * @returns {{data: null, loading: boolean, error: null}}
 */
export const useAPI = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(url, options);
        setData(response.data);
        setError(null);
      } catch (err) {
        setError(err.message || 'Error al cargar datos');
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
};

/**
 * Hook para postear datos a API
 * @returns {{post: Function, loading: boolean, error: null}}
 */
export const usePOST = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const post = async (url, data, headers = {}) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(url, data, { headers });
      setLoading(false);
      return { success: true, data: response.data };
    } catch (err) {
      setError(err.message);
      setLoading(false);
      return { success: false, error: err.message };
    }
  };

  return { post, loading, error };
};
