import { useState } from "react";
import api from "../utils/api";

export default function usePostData(url) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const postData = async (endpoint, payload, headers = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.post(`${url}`, payload, {
        headers: {
          "Content-Type": "application/json",
          ...headers,
        },
      });
      setData(response.data);
      return response.data;
    } catch (err) {
      // If backend returns validation errors, return them directly
      if (err.response && err.response.data && err.response.status >= 400) {
        setError(err.response.data);
        return err.response.data;
      }
      setError(err.response?.data || err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { postData, data, loading, error };
}
