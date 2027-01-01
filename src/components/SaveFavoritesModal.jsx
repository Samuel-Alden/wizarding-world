import { useState } from 'react';
import Modal from './Modal.jsx';

const CHOICES = [
  { key: 'characters', icon: '🧙', label: 'tabCharacters' },
  { key: 'spells', icon: '✨', label: 'tabSpells' },
  { key: 'houses', icon: '🏰', label: 'tabHouses' },
  { key: 'books', icon: '📚', label: 'tabBooks' },
];

export default function SaveFavoritesModal({ initialCategory, initialName, onSave, onClose, onError, t }) {
  const [name, setName] = useState(initialName);
  const [selected, setSelected] = useState(initialCategory ? [initialCategory] : []);

  function toggle(key) {
    setSelected(selected.includes(key) ? selected.filter((k) => k !== key) : [...selected, key]);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return onError(t('nameRequired'));
    if (selected.length === 0) return onError(t('selectCategory'));
    onSave(name.trim(), selected);
  }

  return (
    <Modal title={t('favoritesModalTitle')} onClose={onClose}>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t('favoritesNamePlaceholder')}
          className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg text-ink"
        />
        <div className="grid grid-cols-2 gap-3">
          {CHOICES.map(({ key, icon, label }) => (
            <label key={key} className="flex items-center gap-3 p-3 bg-amber-800 border border-gold/30 rounded-lg cursor-pointer">
              <input type="checkbox" className="w-5 h-5" checked={selected.includes(key)} onChange={() => toggle(key)} />
              <span className="text-amber-100">
                {icon} {t(label)}
              </span>
            </label>
          ))}
        </div>
        <div className="flex gap-3 justify-end mt-6">
          <button type="button" className="btn-glass" onClick={onClose}>
            {t('cancel')}
          </button>
          <button type="submit" className="btn-gold">
            {t('save')}
          </button>
        </div>
      </form>
    </Modal>
  );
}
