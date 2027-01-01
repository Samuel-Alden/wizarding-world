// The small badges showing which search and filters are on
const LABELS = {
  house: 'houseLabel',
  hasChildren: 'hasChildren',
  useContains: 'useContains',
  minPages: 'minPages',
  maxPages: 'maxPages',
};

export default function ActiveFilters({ search, filters, onClearSearch, onClearFilter, t }) {
  const badges = Object.entries(filters)
    .filter(([, value]) => value !== '')
    .map(([key, value]) => ({ key, label: t(LABELS[key]), value, onClear: () => onClearFilter(key) }));

  if (search) {
    badges.unshift({ key: 'search', label: t('searchLabel'), value: search, onClear: onClearSearch });
  }

  return (
    <div className="mt-4 flex flex-wrap gap-2 mb-8">
      {badges.map((badge) => (
        <span key={badge.key} className="inline-flex items-center gap-1 px-3 py-1 border border-gold/30 rounded-full text-sm">
          {badge.label}: {badge.value}
          <button className="ml-1" onClick={badge.onClear} aria-label="Remove filter">
            ✕
          </button>
        </span>
      ))}
    </div>
  );
}
