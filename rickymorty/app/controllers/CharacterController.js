(function(){
  function init(){
    const model = new CharacterModel();
    const listView = new CharacterListView($.qs('#listSection'));
    const detailView = new CharacterDetailView($.qs('#modal'), $.qs('#modalContent'));

    const brandTitle = $.qs('#brandTitle');
    const searchForm = $.qs('#searchForm');
    const searchInput = $.qs('#searchInput');
    const prevBtn = $.qs('#prevPage');
    const nextBtn = $.qs('#nextPage');
    const pageInfo = $.qs('#pageInfo');

    if (!brandTitle || !searchForm || !searchInput || !prevBtn || !nextBtn || !pageInfo) {
      console.error('No se encontraron elementos del DOM necesarios');
      return;
    }

    async function refresh(){
      try {
        pageInfo.textContent = 'Cargando...';
        prevBtn.disabled = true; 
        nextBtn.disabled = true;
        await model.load(model.currentPage);
        listView.render(model.characters);
        pageInfo.textContent = `Página ${model.currentPage} de ${model.totalPages}`;
        prevBtn.disabled = model.currentPage <= 1;
        nextBtn.disabled = model.currentPage >= model.totalPages;
      } catch (error) {
        console.error('Error al cargar personajes:', error);
        pageInfo.textContent = 'Error al cargar los datos';
        listView.render([]);
      }
    }

    // Wire brand title click - return to main page
    brandTitle.addEventListener('click', ()=>{
      model.setFilterName('');
      searchInput.value = '';
      model.currentPage = 1;
      refresh();
    });

    // Wire search
    searchForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      model.setFilterName(searchInput.value.trim());
      model.currentPage = 1;
      refresh();
    });

    // Pagination
    prevBtn.addEventListener('click', ()=>{ if (model.currentPage > 1) { model.currentPage -= 1; refresh(); } });
    nextBtn.addEventListener('click', ()=>{ if (model.currentPage < model.totalPages) { model.currentPage += 1; refresh(); } });

    // Detail
    listView.onSelect = (id)=>{ detailView.showById(id); };

    // Initial load
    refresh();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


