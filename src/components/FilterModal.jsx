import { useState } from 'react';
import Modal from './Modal.jsx';
import { DEFAULT_FILTERS } from '../filters.js';

const HOUSES = ['Gryffindor', 'Hufflepuff', 'Ravenclaw', 'Slytherin'];
const INPUT = 'w-full px-4 py-2 bg-amber-800 border border-gold/30 rounded-lg';

export default function FilterModal({ category, filters, onApply, onClear, onClose, t }) {
  // The choices are kept here until the user presses Apply
  const [draft, setDraft] = useState(filters);

  const update = (key) => (e) => setDraft({ ...draft, [key]: e.target.value });

  return (
    <Modal title={t('filterModalTitle')} onClose={onClose}>
      <div className="space-y-6">
        {category === 'characters' && (
          <>
            <label className="block text-sm font-medium text-amber-200">
              {t('houseLabel')}
              <select className={`${INPUT} mt-2`} value={draft.house} onChange={update('house')}>
                <option value="">{t('houseLabel')} (All)</option>
                {HOUSES.map((house) => (
                  <option key={house} value={house}>
                    {house}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium text-amber-200">
              {t('hasChildren')}
              <select className={`${INPUT} mt-2`} value={draft.hasChildren} onChange={update('hasChildren')}>
                <option value="">{t('hasChildren')} (All)</option>
                <option value="true">{t('yes')}</option>
                <option value="false">{t('no')}</option>
              </select>
            </label>
          </>
        )}

        {category === 'spells' && (
          <label className="block text-sm font-medium text-amber-200">
            {t('useContains')}
            <input type="text" className={`${INPUT} mt-2`} value={draft.useContains} onChange={update('useContains')} />
          </label>
        )}

        {category === 'books' && (
          <div className="grid grid-cols-2 gap-4">
            {['minPages', 'maxPages'].map((key) => (
              <label key={key} className="block text-sm font-medium text-amber-200">
                {t(key)}
                <input type="number" min="0" className={`${INPUT} mt-2`} value={draft[key]} onChange={update(key)} />
              </label>
            ))}
          </div>
        )}

        {category === 'houses' && <p className="text-amber-200 text-center py-4">{t('noFiltersAvailable')}</p>}
      </div>

      <div className="mt-8 flex gap-3 justify-end">
        <button
          className="btn-glass"
          onClick={() => {
            onClear();
            setDraft(DEFAULT_FILTERS[category] || {});
          }}
        >
          {t('clearFilters')}
        </button>
        <button
          className="btn-gold"
          onClick={() => {
            onApply(draft);
            onClose();
          }}
        >
          {t('applyFilters')}
        </button>
      </div>
    </Modal>
  );
}
