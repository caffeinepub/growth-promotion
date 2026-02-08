import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { BrandEnquiryForm } from '../backend';

export function useBrandEnquiry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (form: BrandEnquiryForm) => {
      if (!actor) {
        throw new Error('Please wait while we connect...');
      }
      await actor.submitBrandEnquiry(form);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brandEnquiries'] });
    },
    onError: (error: any) => {
      console.error('Brand enquiry error:', error);
    },
  });

  return {
    submitEnquiry: mutation.mutateAsync,
    isLoading: mutation.isPending,
    isSuccess: mutation.isSuccess,
    error: mutation.error,
  };
}
