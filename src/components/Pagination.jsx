export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  // Show at most 5 page numbers around the current page
  let start = Math.max(1, page - 2);
  const end = Math.min(totalPages, start + 4);
  start = Math.max(1, end - 4);

  const numbers = [];
  for (let i = start; i <= end; i++) numbers.push(i);

  function pageButton(number) {
    return (
      <button
        key={number}
        className={number === page ? 'btn-gold' : 'btn-glass'}
        aria-current={number === page ? 'page' : undefined}
        onClick={() => onChange(number)}
      >
        {number}
      </button>
    );
  }

  return (
    <div className="mt-12 flex items-center justify-center gap-2 flex-wrap">
      {page > 1 && (
        <button className="btn-glass" onClick={() => onChange(page - 1)}>
          « Prev
        </button>
      )}
      {start > 1 && pageButton(1)}
      {start > 2 && <span className="px-2 text-mist">...</span>}
      {numbers.map(pageButton)}
      {end < totalPages - 1 && <span className="px-2 text-mist">...</span>}
      {end < totalPages && pageButton(totalPages)}
      {page < totalPages && (
        <button className="btn-glass" onClick={() => onChange(page + 1)}>
          Next »
        </button>
      )}
    </div>
  );
}
