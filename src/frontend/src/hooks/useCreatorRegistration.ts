import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { CreatorRegistrationForm } from '../backend';

export function useCreatorRegistration() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (form: CreatorRegistrationForm) => {
      if (!actor) {
        throw new Error('Please wait while we connect...');
      }
      await actor.submitCreatorRegistration(form);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['creatorRegistrations'] });
    },
    onError: (error: any) => {
      console.error('Creator registration error:', error);
    },
  });

  return {
    submitRegistration: mutation.mutateAsync,
    isLoading: mutation.isPending,
    isSuccess: mutation.isSuccess,
    error: mutation.error,
  };
}
