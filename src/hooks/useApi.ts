import { useState } from 'react';
import axios from 'axios';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const request = async (method: 'get' | 'post' | 'put' | 'delete', url: string, data?: object) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios({ method, url, data });
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const get = (url: string) => request('get', url);
  const post = (url: string, data: object) => request('post', url, data);
  const put = (url: string, data: object) => request('put', url, data);
  const del = (url: string) => request('delete', url);

  return { get, post, put, del, loading, error };
};