import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { backend } from '@/services/backend';
import { useAuth } from '@/context/AuthContext';

export function useOrders() {
  const { user } = useAuth();
  return useQuery({ queryKey: ['orders', user.id], queryFn: () => backend.getOrders() });
}

export function useOrder(id) {
  const { user } = useAuth();
  return useQuery({ queryKey: ['orders', user.id, id], queryFn: () => backend.getOrder(id), retry: false });
}

export function useCreateOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: backend.createOrder,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['orders'] }),
    // também no erro: o pedido pode falhar porque o estoque mudou
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
  });
}
