import { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

function Dialog({ onClose, label, children }) {
  const ref = useRef(null);

  // no layout effect, close() roda antes de o dialog sair da tela e devolve o foco a quem abriu
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose() }}
      className="fixed inset-0 h-full max-h-none w-full max-w-none bg-black/40"
    >
      <div
        className="flex min-h-full items-center justify-center p-4"
        onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
      >
        <div className="max-h-[90vh] overflow-y-auto rounded bg-white shadow-xl">
          {children}
        </div>
      </div>
    </dialog>
  );
}

function Modal({ visible, ...props }) {
  // no body, para o clique no modal não chegar ao link do card
  return visible ? createPortal(<Dialog {...props} />, document.body) : null;
}

export default Modal;
