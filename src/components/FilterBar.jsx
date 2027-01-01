export default function FilterBar({ search, onSearchChange, sort, onSortChange, onOpenFilters, t }) {
  return (
    <div className="search-glass mb-8 p-4 flex flex-col sm:flex-row gap-4">
      <div className="flex-1">
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t('searchPlaceholder')}
          className="w-full pl-10 pr-4 py-3 bg-transparent border border-gold/30 rounded-lg text-ink focus:outline-none"
        />
      </div>
      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        className="bg-transparent border border-gold/30 rounded-lg px-4 py-3 text-ink"
      >
        <option value="name-asc">{t('sortNameAsc')}</option>
        <option value="name-desc">{t('sortNameDesc')}</option>
        <option value="index-asc">{t('sortIndexAsc')}</option>
        <option value="index-desc">{t('sortIndexDesc')}</option>
      </select>
      <button className="btn-gold gold-sparkle" onClick={onOpenFilters}>
        {t('filterBtn')}
      </button>
    </div>
  );
}
