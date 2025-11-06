(function(global){
  class CharacterModel {
    constructor(){
      this.currentPage = 1;
      this.totalPages = 1;
      this.nameFilter = '';
      this.characters = [];
      this.loading = false;
    }

    async load(page=1){
      this.loading = true;
      try {
        const data = await Api.getCharacters({ page, name: this.nameFilter });
        this.characters = data.results || [];
        this.currentPage = page;
        this.totalPages = (data.info && data.info.pages) ? data.info.pages : 1;
        return { ok: true };
      } catch (e) {
        // Si la API responde 404 por no encontrar resultados, normalizamos a lista vacía
        this.characters = [];
        this.currentPage = 1;
        this.totalPages = 1;
        return { ok: false, error: e };
      } finally {
        this.loading = false;
      }
    }

    setFilterName(name){
      this.nameFilter = name || '';
    }
  }

  global.CharacterModel = CharacterModel;
})(window);


