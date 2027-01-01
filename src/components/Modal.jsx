import { useEffect } from 'react';

// Popup window used by both the filter and favorites popups
export default function Modal({ title, onClose, children }) {
  // Stop the page behind from scrolling while the popup is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="modal-backdrop absolute inset-0 backdrop-blur-sm" onClick={onClose} />
      <div className="glass-deep modal-panel w-full max-w-md p-6 rounded-2xl relative">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-cinzel text-2xl text-gold">{title}</h2>
          <button className="text-gold-bright text-xl" onClick={onClose}>
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
