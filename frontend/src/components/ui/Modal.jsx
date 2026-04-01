import { useEffect } from "react";

function Modal({ visible, children }) {
  if (!visible) return null;

  useEffect(() => {
    document.body.style.overflow = visible ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [visible])

  return (
    <div className="fixed inset-0 z-50 bg-black/40">
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="max-h-[90vh] overflow-y-auto rounded bg-white shadow-xl">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;