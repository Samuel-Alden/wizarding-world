import FavoriteCard from './FavoriteCard.jsx';

export default function FavoritesTab({ saved, t, onAdd, onRemove }) {
  // Turn the four lists into one list of { category, item }
  const all = Object.entries(saved.favorites).flatMap(([category, items]) =>
    items.map((item) => ({ category, item }))
  );

  if (all.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">📜</div>
        <h2 className="font-cinzel text-2xl text-amber-600 mb-2">{t('noFavorites')}</h2>
        <p className="text-amber-500 mb-6">{t('favoritesModalDesc')}</p>
        <button className="btn-gold" onClick={onAdd}>
          {t('save')}
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6 flex justify-between items-center">
        <h2 className="font-cinzel text-2xl text-amber-600">
          {t('viewFavoritesTitle')} ({saved.userName})
        </h2>
        <button className="btn-glass text-sm" onClick={onAdd}>
          {t('addToFavorites')}
        </button>
      </div>
      <div className="grid gap-4">
        {all.map(({ category, item }) => (
          <FavoriteCard
            key={`${category}-${item.index}`}
            category={category}
            item={item}
            t={t}
            onRemove={() => onRemove(category, item.index)}
          />
        ))}
      </div>
    </>
  );
}
