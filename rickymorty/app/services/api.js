(function(global) {
  const BASE_URL = 'https://rickandmortyapi.com/api';

  async function httpGet(url) {
    const res = await fetch(url);
    if (!res.ok) {
      if (res.status === 404) {
        // Normalizar a respuesta vacía para búsquedas sin resultados
        return { info: { count: 0, pages: 1, next: null, prev: null }, results: [] };
      }
      throw new Error('Error de red: ' + res.status);
    }
    return res.json();
  }

  function buildUrl(path, params) {
    const url = new URL(BASE_URL + path);
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v);
      });
    }
    return url.toString();
  }

  const Api = {
    async getCharacters({ page = 1, name = '' } = {}) {
      const url = buildUrl('/character', { page, name });
      return httpGet(url);
    },

    async getCharacterById(id) {
      const url = buildUrl('/character/' + id);
      return httpGet(url);
    }
  };

  global.Api = Api;
})(window);


