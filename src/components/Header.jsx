import { useState } from 'react';

const LANGUAGES = {
  en: { flag: '🇬🇧', name: 'English' },
  es: { flag: '🇪🇸', name: 'Español' },
  fr: { flag: '🇫🇷', name: 'Français' },
  it: { flag: '🇮🇹', name: 'Italiano' },
  pt: { flag: '🇵🇹', name: 'Português' },
  uk: { flag: '🇺🇦', name: 'Українська' },
};

const TABS = [
  { key: 'characters', label: 'tabCharacters' },
  { key: 'spells', label: 'tabSpells' },
  { key: 'houses', label: 'tabHouses' },
  { key: 'books', label: 'tabBooks' },
  { key: 'favorites', label: 'tabFavorites' },
];

export default function Header({ language, onLanguageChange, tab, onTabChange, t }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="glass-header sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg className="gold-sparkle" width="32" height="32" viewBox="0 0 32 32">
              <rect x="14" y="4" width="4" height="24" rx="2" fill="#6b4a2b" />
              <circle cx="16" cy="3" r="5" fill="#F3D98B" opacity="0.6" />
              <circle cx="16" cy="3" r="2" fill="#fff" />
            </svg>
            <h1 className="font-cinzel text-2xl font-bold gold-sparkle">{t('siteTitle')}</h1>
          </div>

          <div className="relative">
            <button className="glass btn-glass flex items-center gap-2 px-3 py-2 rounded-lg" onClick={() => setOpen(!open)}>
              <span>{LANGUAGES[language].flag}</span>
              <span className="font-medium text-ink">{LANGUAGES[language].name}</span>
            </button>
            {open && (
              <>
                {/* Invisible layer: clicking outside closes the menu */}
                <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
                <div className="glass-deep absolute right-0 mt-2 w-40 rounded-lg z-50 p-2">
                  {Object.entries(LANGUAGES).map(([code, { flag, name }]) => (
                    <button
                      key={code}
                      className="w-full px-4 py-2 text-left hover:bg-white/10 rounded flex items-center gap-2 text-ink"
                      onClick={() => {
                        onLanguageChange(code);
                        setOpen(false);
                      }}
                    >
                      {flag} {name}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <nav className="glass-nav" role="tablist">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 py-3">
            {TABS.map(({ key, label }) => (
              <button key={key} className="tab-btn" role="tab" aria-selected={tab === key} onClick={() => onTabChange(key)}>
                {t(label)}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
