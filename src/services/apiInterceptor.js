import api from "./api";

export function setupInterceptors(setLoading, setMessage) {
  // REQUEST
  api.interceptors.request.use(
    (config) => {
      setLoading(true);

      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
    (error) => {
      setLoading(false);
      return Promise.reject(error);
    }
  );

  // RESPONSE
  api.interceptors.response.use(
    (response) => {
      setLoading(false);
      return response;
    },
    (error) => {
      setLoading(false);

      // mensagem amigável global
      if (error.response?.data?.message) {
        setMessage(error.response.data.message);
      } else {
        setMessage("Erro inesperado. Tente novamente.");
      }

      // logout automático se token inválido
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/";
      }

      return Promise.reject(error);
    }
  );
}