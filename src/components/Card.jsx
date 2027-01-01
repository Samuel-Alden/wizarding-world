// One card. What it shows depends on the category.
export default function Card({ category, item, delay, t, onFavorite }) {
  return (
    <article className="card p-5 flex flex-col gap-3 group" style={{ animationDelay: `${delay}ms` }}>
      {category === 'characters' && (
        <>
          <div className="h-48 rounded-xl overflow-hidden">
            <img
              src={item.image}
              alt={item.fullName}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <h3 className="font-cinzel text-lg font-bold text-gold">{item.fullName}</h3>
          <p className="text-sm text-mist">
            {t('interpretedBy')}: {item.interpretedBy || 'Unknown'}
          </p>
        </>
      )}

      {category === 'spells' && (
        <>
          <h3 className="font-cinzel text-lg text-gold">{item.spell}</h3>
          <p className="text-sm text-mist flex-1">{item.use}</p>
        </>
      )}

      {category === 'houses' && (
        <>
          <h3 className="font-cinzel text-xl text-gold">{item.house}</h3>
          <p className="text-sm text-mist">
            {t('founder')}: {item.founder}
          </p>
        </>
      )}

      {category === 'books' && (
        <>
          <h3 className="font-cinzel text-lg text-gold">{item.title}</h3>
          <p className="text-sm text-mist">
            {t('pages')}: {item.pages}
          </p>
        </>
      )}

      <button className="btn-glass mt-auto w-full" onClick={onFavorite}>
        {t('addToFavorites')}
      </button>
    </article>
  );
}
