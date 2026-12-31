import { Heart } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';

function WishlistButton({ id, name, className = '' }) {
  const { ids, toggle } = useWishlist();
  const saved = ids.includes(id);

  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      aria-pressed={saved}
      aria-label={`Salvar ${name} na wishlist`}
      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-brand-primary shadow transition-colors hover:text-brand-tertiary ${className}`}
    >
      <Heart size={18} className={saved ? 'fill-current' : ''} />
    </button>
  );
}

export default WishlistButton;
