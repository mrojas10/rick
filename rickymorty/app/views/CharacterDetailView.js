(function(global){
  class CharacterDetailView {
    constructor(modalEl, contentEl){
      this.modal = modalEl;
      this.content = contentEl;
      this._bindClose();
    }

    _bindClose(){
      this.modal.addEventListener('click', (e) => {
        const target = e.target;
        if (target.matches('[data-close]')) this.hide();
      });
      document.addEventListener('keydown', (e)=>{
        if (this.modal.getAttribute('aria-hidden') === 'false' && e.key === 'Escape') this.hide();
      });
    }

    async showById(id){
      try {
        if (!id) {
          console.error('ID no válido:', id);
          return;
        }
        const data = await Api.getCharacterById(id);
        if (data) {
          this.render(data);
          this.modal.setAttribute('aria-hidden', 'false');
        } else {
          console.error('No se recibieron datos para el ID:', id);
        }
      } catch (error) {
        console.error('Error al cargar detalles del personaje:', error);
        alert('Error al cargar los detalles del personaje. Por favor, intenta de nuevo.');
      }
    }

    hide(){
      this.modal.setAttribute('aria-hidden', 'true');
    }

    render(c){
      this.content.innerHTML = `
        <div class="detail">
          <img src="${c.image}" alt="${c.name}">
          <div>
            <h2>${c.name}</h2>
            <div class="grid">
              <div class="kv"><div class="k">Estado</div><div class="v">${c.status}</div></div>
              <div class="kv"><div class="k">Especie</div><div class="v">${c.species}</div></div>
              <div class="kv"><div class="k">Género</div><div class="v">${c.gender}</div></div>
              <div class="kv"><div class="k">Origen</div><div class="v">${c.origin?.name || '—'}</div></div>
              <div class="kv"><div class="k">Ubicación</div><div class="v">${c.location?.name || '—'}</div></div>
              <div class="kv"><div class="k">Episodios</div><div class="v">${(c.episode||[]).length}</div></div>
            </div>
          </div>
        </div>
      `;
    }
  }

  global.CharacterDetailView = CharacterDetailView;
})(window);


