(function(global){
  function statusClass(status){
    const s = (status||'').toLowerCase();
    if (s === 'alive') return 'status-alive';
    if (s === 'dead') return 'status-dead';
    return 'status-unknown';
  }

  class CharacterListView {
    constructor(container){
      this.container = container;
      this.onSelect = null; // (id) => void
    }

    render(characters){
      if (!this.container) {
        console.error('Contenedor no encontrado');
        return;
      }
      
      if (!characters || characters.length === 0){
        this.container.innerHTML = '<div class="empty">Sin resultados. Intenta otro nombre.</div>';
        return;
      }
      const frag = document.createDocumentFragment();
      characters.forEach(c => {
        const card = $.el('article');
        card.className = 'card';
        const imageUrl = c.image || '';
        const name = c.name || 'Sin nombre';
        const characterId = c.id;
        
        const img = $.el('img');
        img.loading = 'lazy';
        img.alt = name;
        img.style.width = '100%';
        img.style.height = '220px';
        img.style.objectFit = 'cover';
        img.style.display = 'block';
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        
        // Placeholder mientras carga
        img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="300"%3E%3Crect fill="%23c2185b" width="300" height="300"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="14" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3ECargando...%3C/text%3E%3C/svg%3E';
        
        // Cargar la imagen real
        const realImg = new Image();
        realImg.onload = function() {
          img.src = imageUrl;
          img.style.opacity = '1';
        };
        realImg.onerror = function() {
          img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="300"%3E%3Crect fill="%23e91e63" width="300" height="300"/%3E%3Ctext fill="%23ffffff" font-family="Arial" font-size="14" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EImagen no disponible%3C/text%3E%3C/svg%3E';
          img.style.opacity = '1';
        };
        realImg.src = imageUrl;
        
        const cardBody = $.el('div');
        cardBody.className = 'card-body';
        cardBody.innerHTML = `
          <div class="row">
            <h3 class="title">${name}</h3>
            <span class="pill ${statusClass(c.status)}">${c.status || 'Unknown'}</span>
          </div>
          <div class="meta">${c.species || '—'} • ${c.gender || '—'}</div>
          <div class="meta">Última ubicación: ${c.location?.name || '—'}</div>
          <button type="button" class="btn secondary details-btn" data-id="${characterId}">Detalles</button>
        `;
        
        card.appendChild(img);
        card.appendChild(cardBody);
        frag.appendChild(card);
      });
      
      this.container.innerHTML = '';
      this.container.appendChild(frag);

      // Agregar event listeners a los botones de detalles
      const detailButtons = this.container.querySelectorAll('.details-btn[data-id]');
      detailButtons.forEach(btn => {
        const handleClick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          const id = btn.getAttribute('data-id');
          if (id && this.onSelect) {
            console.log('Botón clickeado, ID:', id);
            this.onSelect(parseInt(id, 10));
          } else {
            console.error('Error: ID no válido o onSelect no definido', { id, onSelect: this.onSelect });
          }
        };
        btn.addEventListener('click', handleClick);
        btn.addEventListener('mousedown', (e) => e.stopPropagation());
      });
    }
  }

  global.CharacterListView = CharacterListView;
})(window);


