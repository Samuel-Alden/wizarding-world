import { useEffect, useState } from 'react';
import { translations } from './translations.js';
import { fetchData } from './api.js';
import { DEFAULT_FILTERS, filterAndSort } from './filters.js';
import Header from './components/Header.jsx';
import FilterBar from './components/FilterBar.jsx';
import ActiveFilters from './components/ActiveFilters.jsx';
import Card from './components/Card.jsx';
import Pagination from './components/Pagination.jsx';
import FilterModal from './components/FilterModal.jsx';
import SaveFavoritesModal from './components/SaveFavoritesModal.jsx';
import FavoritesTab from './components/FavoritesTab.jsx';
import Starfield from './components/Starfield.jsx';

const CATEGORIES = ['characters', 'spells', 'houses', 'books'];
const ITEMS_PER_PAGE = 12;
const STORAGE_KEY = 'wizardingWorldFavorites';
const EMPTY_LISTS = { characters: [], spells: [], houses: [], books: [] };

const GRID_CLASSES = {
  characters: 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  spells: 'sm:grid-cols-2 lg:grid-cols-4',
  houses: 'sm:grid-cols-2 lg:grid-cols-4',
  books: 'sm:grid-cols-3 lg:grid-cols-4',
};

// Read the saved favorites when the app starts
function loadSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      userName: saved?.userName || '',
      favorites: { ...EMPTY_LISTS, ...saved?.favorites },
    };
  } catch {
    return { userName: '', favorites: EMPTY_LISTS };
  }
}

// Add an item to a category, unless it is already there
function addItem(favorites, category, item) {
  const exists = favorites[category].some((fav) => fav.index === item.index);
  if (exists) return favorites;
  return { ...favorites, [category]: [...favorites[category], item] };
}

export default function App() {
  const [language, setLanguage] = useState('en');
  const [tab, setTab] = useState('characters');
  const [data, setData] = useState(EMPTY_LISTS);
  const [loading, setLoading] = useState(true);
  const [firstLoad, setFirstLoad] = useState(true);

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('name-asc');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);

  const [saved, setSaved] = useState(loadSaved);
  const [showFilters, setShowFilters] = useState(false);
  // null = closed. Otherwise holds the card the user clicked (if any).
  const [saveModal, setSaveModal] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Translate a key into the current language
  const t = (key) => translations[language][key] || key;

  function showToast(message, type) {
    const id = crypto.randomUUID();
    setToasts((old) => [...old, { id, message, type }]);
    setTimeout(() => setToasts((old) => old.filter((toast) => toast.id !== id)), 4000);
  }

  // Load all the data again whenever the language changes
  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    async function load() {
      let failed = false;
      const lists = await Promise.all(
        CATEGORIES.map((category) =>
          fetchData(language, category).catch(() => {
            failed = true;
            return [];
          })
        )
      );
      if (cancelled) return;

      setData({ characters: lists[0], spells: lists[1], houses: lists[2], books: lists[3] });
      if (failed) showToast(translations[language].errorLoading, 'error');
      setLoading(false);
      setFirstLoad(false);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [language]);

  // Keep the browser tab title translated
  useEffect(() => {
    document.title = translations[language].siteTitle;
  }, [language]);

  // Save favorites to the browser whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }, [saved]);

  // Work out what to show. No extra state needed, it is recalculated on every render.
  const isFavoritesTab = tab === 'favorites';
  const tabFilters = filters[tab] || {};
  const items = isFavoritesTab ? [] : filterAndSort(data[tab], tab, search, tabFilters, sort);
  const totalPages = Math.ceil(items.length / ITEMS_PER_PAGE);
  const pageItems = items.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  function changeTab(newTab) {
    setTab(newTab);
    setPage(1);
  }

  function changeSearch(value) {
    setSearch(value);
    setPage(1);
  }

  function changeFilters(newTabFilters) {
    setFilters({ ...filters, [tab]: newTabFilters });
    setPage(1);
  }

  function clearFilters() {
    changeFilters(DEFAULT_FILTERS[tab] || {});
    setSearch('');
  }

  function changePage(newPage) {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleFavoriteClick(category, item) {
    // Ask for the name first, if we do not have it yet
    if (!saved.userName) {
      setSaveModal({ category, item });
      return;
    }
    setSaved({ ...saved, favorites: addItem(saved.favorites, category, item) });
    showToast(t('favoritesSaved'), 'success');
  }

  function saveFromModal(name, categories) {
    let favorites = saved.favorites;
    categories.forEach((category) => {
      // Save the clicked card, or the first item of the category
      const item = saveModal.category === category ? saveModal.item : data[category][0];
      if (item) favorites = addItem(favorites, category, item);
    });
    setSaved({ userName: name, favorites });
    setSaveModal(null);
    showToast(t('favoritesSaved'), 'success');
    changeTab('favorites');
  }

  function removeFavorite(category, index) {
    const list = saved.favorites[category].filter((fav) => fav.index !== index);
    setSaved({ ...saved, favorites: { ...saved.favorites, [category]: list } });
    showToast(t('removeFromFavorites'), 'success');
  }

  function renderContent() {
    if (isFavoritesTab) {
      return (
        <FavoritesTab saved={saved} t={t} onAdd={() => setSaveModal({})} onRemove={removeFavorite} />
      );
    }
    if (loading) {
      return (
        <div className="flex items-center justify-center py-16">
          <div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin" />
        </div>
      );
    }
    if (items.length === 0) {
      return <div className="text-center py-16 text-mist font-cinzel text-xl">{t('noResults')}</div>;
    }
    return (
      <div className={`grid grid-cols-1 gap-6 ${GRID_CLASSES[tab]}`}>
        {pageItems.map((item, i) => (
          <Card
            key={`${tab}-${item.index}`}
            category={tab}
            item={item}
            delay={i * 50}
            t={t}
            onFavorite={() => handleFavoriteClick(tab, item)}
          />
        ))}
      </div>
    );
  }

  return (
    <>
      <Starfield />

      {firstLoad && (
        <div className="fixed inset-0 backdrop-blur-md flex items-center justify-center z-[60]">
          <div className="text-center">
            <div
              className="w-20 h-20 rounded-full animate-spin mx-auto mb-4"
              style={{ boxShadow: '0 0 40px rgba(212,175,55,0.6)' }}
            />
            <p className="font-cinzel text-xl text-ink">{t('loading')}</p>
          </div>
        </div>
      )}

      <Header language={language} onLanguageChange={setLanguage} tab={tab} onTabChange={changeTab} t={t} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <FilterBar
          search={search}
          onSearchChange={changeSearch}
          sort={sort}
          onSortChange={(value) => {
            setSort(value);
            setPage(1);
          }}
          onOpenFilters={() => setShowFilters(true)}
          t={t}
        />
        <ActiveFilters
          search={search}
          filters={tabFilters}
          onClearSearch={() => changeSearch('')}
          onClearFilter={(key) => changeFilters({ ...tabFilters, [key]: '' })}
          t={t}
        />
        <section aria-live="polite">{renderContent()}</section>
        {!isFavoritesTab && !loading && (
          <Pagination page={page} totalPages={totalPages} onChange={changePage} />
        )}
      </main>

      {showFilters && (
        <FilterModal
          category={tab}
          filters={tabFilters}
          onApply={changeFilters}
          onClear={clearFilters}
          onClose={() => setShowFilters(false)}
          t={t}
        />
      )}

      {saveModal && (
        <SaveFavoritesModal
          initialCategory={saveModal.category}
          initialName={saved.userName}
          onSave={saveFromModal}
          onClose={() => setSaveModal(null)}
          onError={(message) => showToast(message, 'error')}
          t={t}
        />
      )}

      <div className="fixed bottom-6 right-6 z-[70] flex flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`px-4 py-3 rounded-lg shadow-lg text-white ${toast.type === 'error' ? 'bg-red-600' : 'bg-green-600'}`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </>
  );
}
