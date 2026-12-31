import { useMutation } from '@tanstack/react-query';
import { createAddressRequest, createUserRequest, loginRequest } from '@/services/authServices';

export function useCreateAddress() {
  return useMutation({
    mutationFn: createAddressRequest,
  });
}

export function useCreateUser() {
  return useMutation({
    mutationFn: createUserRequest,
  });
}

export function useLogin() {
  return useMutation({
    mutationFn: loginRequest,
  });
}