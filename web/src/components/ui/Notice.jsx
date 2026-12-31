import { Info } from 'lucide-react';

function Notice({ children }) {
  return (
    <div role="status" className="flex items-center gap-3 rounded border-l-4 border-brand-primary bg-white p-4 font-semibold text-dark-gray-2">
      <Info size={22} className="shrink-0 text-brand-primary" />
      <span>{children}</span>
    </div>
  );
}

export default Notice;
