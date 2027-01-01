const TAB_LABELS = { characters: 'tabCharacters', spells: 'tabSpells', houses: 'tabHouses', books: 'tabBooks' };

export default function FavoriteCard({ category, item, t, onRemove }) {
  const image = item.image || item.cover;

  return (
    <div className="card p-4 flex gap-4">
      <div className="flex-shrink-0 w-24 text-center">
        {image ? (
          <img src={image} alt="" className="w-16 h-20 object-cover rounded mx-auto" />
        ) : (
          <div className="text-4xl">{item.emoji || '✨'}</div>
        )}
      </div>
      <div className="flex-1">
        <h4 className="font-cinzel text-lg font-bold text-gold">
          {item.fullName || item.spell || item.house || item.title}
        </h4>
        <p className="text-sm text-mist">
          {category === 'characters' && `${item.nickname} · ${item.hogwartsHouse}`}
          {category === 'spells' && item.use}
          {category === 'houses' && `${t('founder')}: ${item.founder} · ${t('animal')}: ${item.animal}`}
          {category === 'books' && `#${item.number} · ${item.pages} ${t('pages')}`}
        </p>
        <span className="block text-xs text-amber-300 uppercase tracking-wide mt-2">{t(TAB_LABELS[category])}</span>
        <button className="mt-2 text-amber-300 hover:text-red-400 text-sm" onClick={onRemove}>
          {t('removeFromFavorites')}
        </button>
      </div>
    </div>
  );
}
