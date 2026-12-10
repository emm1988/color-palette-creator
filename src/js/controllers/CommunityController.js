import PaletteListView from '../views/PaletteListView.js';
import samplePalettes from '../model/samplePalettes.js';

// Manage community palettes
export default function initCommunity(storage, savedPalettes) {
    const communityFeed = document.querySelector('#community-feed');
    const paletteListView = new PaletteListView(communityFeed);
    const favoriteIds = new Set(storage.getFavorites());

    // Favorites filter
    const filterButtons = document.querySelectorAll('.palette-filter-btn');
    const favoritesCount = document.querySelector('#favorites-count');
    
    let currentFilter = 'all';
    // Palette search
    const paletteSearch = document.querySelector('#palette-search');
    
    
    // Sorting preference
    const sortPalettes = document.querySelector('#sort-palettes');
    const savedSort = storage.getSortPreference();
    
    // Restore valid sorting preference
    if (savedSort && savedSort !== 'trending' && savedSort !== 'popular') {
      sortPalettes.value = savedSort;
    } else {
      sortPalettes.value = 'default';
      storage.saveSortPreference('default');
    }
    
    // Save and apply sorting preference
    sortPalettes.addEventListener('change', () => {
      storage.saveSortPreference(sortPalettes.value);
      renderCommunityFeed();
    });
    
    // Render and filter palettes
    function renderCommunityFeed() {
      const allPalettes = [...samplePalettes, ...savedPalettes];
    
      const favoritePalettes = allPalettes.filter(
        (palette) => favoriteIds.has(palette.id)
      );
    
      favoritesCount.textContent = favoritePalettes.length;
    
      let visiblePalettes = currentFilter === 'favorites'
        ? favoritePalettes
        : allPalettes;
    
      // Search palettes
      const searchText = paletteSearch.value.trim().toLowerCase();
    
      if (searchText) {
        visiblePalettes = visiblePalettes.filter((palette) => {
          const searchData = [
            palette.name,
            palette.author,
            palette.harmony,
            ...palette.tags,
            ...palette.colors
          ].join(' ').toLowerCase();
    
          return searchData.includes(searchText);
        });
      }
      // Sort palettes
      switch (sortPalettes.value) {
        case 'newest':
          visiblePalettes.sort((a, b) =>
            (Date.parse(b.createdAt) || 0) -
            (Date.parse(a.createdAt) || 0)
          );
          break;
    
        case 'oldest':
          visiblePalettes.sort((a, b) =>
            (Date.parse(a.createdAt) || 0) -
            (Date.parse(b.createdAt) || 0)
          );
          break;
    
        case 'name-asc':
          visiblePalettes.sort((a, b) =>
            a.name.localeCompare(b.name)
          );
          break;
    
        case 'name-desc':
          visiblePalettes.sort((a, b) =>
            b.name.localeCompare(a.name)
          );
          break;
    
        case 'favorites':
          visiblePalettes.sort((a, b) =>
            Number(favoriteIds.has(b.id)) -
            Number(favoriteIds.has(a.id))
          );
          break;
    
        case 'color-count':
          visiblePalettes.sort((a, b) =>
            a.colorCount - b.colorCount
          );
          break;
      }
      paletteListView.render(visiblePalettes, favoriteIds);
    
      // No search results
      if (searchText && visiblePalettes.length === 0) {
        communityFeed.innerHTML = `
          <div class="empty-favorites">
            <h3>No palettes found</h3>
            <p>Try a different name, color or tag.</p>
          </div>
        `;
      } else if (
        currentFilter === 'favorites' &&
        visiblePalettes.length === 0
      ) {
        communityFeed.innerHTML = `
          <div class="empty-favorites">
            <span aria-hidden="true">♡</span>
            <h3>No favorites yet</h3>
            <p>Explore palettes and save the ones you prefer :)</p>
          </div>
        `;
      }
    }
    
    renderCommunityFeed();
    
    // Search while typing
    paletteSearch.addEventListener('input', renderCommunityFeed);
    // Search palettes by tag
    communityFeed.addEventListener('click', (event) => {
      const tagBtn = event.target.closest('.palette-tag');
    
      if (!tagBtn) return;
    
      paletteSearch.value = tagBtn.dataset.tag;
      renderCommunityFeed();
      paletteSearch.focus();
    });
    
    // Two filters
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        currentFilter = button.dataset.filter;
    
        filterButtons.forEach((filterButton) => {
          const isActive = filterButton === button;
    
          filterButton.classList.toggle('active', isActive);
          filterButton.setAttribute('aria-pressed', isActive);
        });
    
        renderCommunityFeed();
      });
    });
    // Delete saved palettes
    communityFeed.addEventListener('click', (event) => {
    const deleteBtn = event.target.closest('.delete-palette-btn');

    if (!deleteBtn) return;

    const paletteId = deleteBtn.dataset.id;

    const index = savedPalettes.findIndex(
        (palette) => palette.id === paletteId
    );

    if (index === -1) return;

    const confirmed = confirm('Do you want to delete this palette?');

    if (!confirmed) return;

    savedPalettes.splice(index, 1);
    favoriteIds.delete(paletteId);
    storage.saveFavorites([...favoriteIds]);

    storage.savePalettes(savedPalettes);

    renderCommunityFeed();
    });
    // Save and delete favorites
    communityFeed.addEventListener('click', (event) => {
    const favoriteBtn = event.target.closest('.favorite-btn');

    if (!favoriteBtn) return;

    const paletteId = favoriteBtn.dataset.id;

    if (favoriteIds.has(paletteId)) {
        favoriteIds.delete(paletteId);
    } else {
        favoriteIds.add(paletteId);
    }

    storage.saveFavorites([...favoriteIds]);

    renderCommunityFeed();

    communityFeed
        .querySelector(`.favorite-btn[data-id="${paletteId}"]`)
        ?.focus();
    });

    return renderCommunityFeed;
}