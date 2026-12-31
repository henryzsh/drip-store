import { useMutation } from '@tanstack/react-query';
import { useAuth } from '@/context/AuthContext';
import { backend } from '@/services/backend';

export function useCreateUser() {
  const { login } = useAuth();
  return useMutation({ mutationFn: backend.createUser, onSuccess: login });
}

export function useLogin() {
  const { login } = useAuth();
  return useMutation({ mutationFn: backend.login, onSuccess: login });
}

export function useUpdateUser() {
  const { updateUser } = useAuth();
  return useMutation({ mutationFn: backend.updateUser, onSuccess: updateUser });
}
