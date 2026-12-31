import { useQuery } from '@tanstack/react-query';
import { backend } from '@/services/backend';

const EMPTY = [];

export function useProducts() {
  const { data = EMPTY, isPending, isError } = useQuery({
    queryKey: ['products'],
    queryFn: () => backend.getProducts(),
    initialData: backend.initialProducts,
    staleTime: 5 * 60 * 1000,
  });

  return { products: data, isPending, isError };
}
