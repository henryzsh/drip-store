import { useEffect } from "react";
import { createPortal } from "react-dom";

function Modal({ visible, onClose, label, children }) {
  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [visible])

  if (!visible) return null;

  // no body, porque um pai com transform prenderia o modal dentro dele
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-50 bg-black/40"
      onKeyDown={(e) => { if (e.key === 'Escape') onClose?.() }}
    >
      <div
        className="flex min-h-full items-center justify-center p-4"
        onClick={(e) => { if (e.target === e.currentTarget) onClose?.() }}
      >
        <div className="max-h-[90vh] overflow-y-auto rounded bg-white shadow-xl">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default Modal;
