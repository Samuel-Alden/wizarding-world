export const DEFAULT_FILTERS = {
  characters: { house: '', hasChildren: '' },
  spells: { useContains: '' },
  houses: {},
  books: { minPages: '', maxPages: '' },
};

function getName(item) {
  return item.fullName || item.spell || item.house || item.title || '';
}

// All the text that the search box looks through
function getSearchText(item, category) {
  switch (category) {
    case 'characters':
      return [item.fullName, item.nickname, item.hogwartsHouse, item.interpretedBy, ...(item.children || [])].join(' ');
    case 'spells':
      return [item.spell, item.use].join(' ');
    case 'houses':
      return [item.house, item.founder, item.animal, ...(item.colors || [])].join(' ');
    case 'books':
      return [item.title, item.originalTitle, item.description].join(' ');
    default:
      return '';
  }
}

// Returns a new list: searched, filtered and sorted
export function filterAndSort(list, category, search, filters, sort) {
  let result = list.filter((item) =>
    getSearchText(item, category).toLowerCase().includes(search.toLowerCase())
  );

  if (category === 'characters') {
    if (filters.house) {
      result = result.filter((item) => item.hogwartsHouse === filters.house);
    }
    if (filters.hasChildren) {
      const wanted = filters.hasChildren === 'true';
      result = result.filter((item) => (item.children?.length > 0) === wanted);
    }
  }

  if (category === 'spells' && filters.useContains) {
    const text = filters.useContains.toLowerCase();
    result = result.filter((item) => (item.use || '').toLowerCase().includes(text));
  }

  if (category === 'books') {
    if (filters.minPages) result = result.filter((item) => item.pages >= Number(filters.minPages));
    if (filters.maxPages) result = result.filter((item) => item.pages <= Number(filters.maxPages));
  }

  return result.sort((a, b) => {
    if (sort === 'name-asc') return getName(a).localeCompare(getName(b));
    if (sort === 'name-desc') return getName(b).localeCompare(getName(a));
    if (sort === 'index-asc') return a.index - b.index;
    return b.index - a.index;
  });
}
