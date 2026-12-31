import { useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { useWishlist } from '@/context/WishlistContext';

function WishlistButton({ id, name, className = '' }) {
  const { ids, toggle } = useWishlist();
  const [confirming, setConfirming] = useState(false);
  const buttonRef = useRef(null);
  const saved = ids.includes(id);

  const handleClick = () => {
    toggle(id);
    if (!saved) setConfirming(true);
  }

  const close = () => {
    setConfirming(false);
    buttonRef.current.focus();
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={handleClick}
        aria-pressed={saved}
        aria-label={`Colocar ${name} nos favoritos`}
        className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-brand-primary shadow transition-colors hover:text-brand-tertiary ${className}`}
      >
        <Heart size={18} className={saved ? 'fill-current' : ''} />
      </button>

      <Modal visible={confirming} onClose={close} label="Produto nos favoritos">
        <div className="flex max-w-80 flex-col items-center gap-4 p-7.5 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
            <Heart size={28} className="fill-current" />
          </span>
          <p className="text-base leading-relaxed text-dark-gray-2">
            Você colocou <strong>{name}</strong> nos favoritos.
          </p>
          <button
            type="button"
            autoFocus
            onClick={close}
            className="h-11 w-full cursor-pointer rounded bg-brand-primary text-sm font-bold text-white transition-colors hover:bg-brand-tertiary"
          >
            Continuar comprando
          </button>
        </div>
      </Modal>
    </>
  );
}

export default WishlistButton;
