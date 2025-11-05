import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiClient } from './client';
import { useAuthStore } from '../store/useAuthStore';
import { Conversation, Flow, Lead } from '../types/api';

export const useSignIn = () => {
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: async (payload: { email: string; password: string }) => {
      const { data } = await apiClient.post('/auth/signin', payload);
      return data.data;
    },
    onSuccess: (data) => {
      setSession({
        user: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
      });
    },
  });
};

export const useLeads = (filters?: Record<string, unknown>) =>
  useQuery<Lead[]>({
    queryKey: ['leads', filters],
    queryFn: async () => {
      const { data } = await apiClient.get('/leads', { params: filters });
      return data.data;
    },
  });

export const useConversations = () =>
  useQuery<Conversation[]>({
    queryKey: ['conversations'],
    queryFn: async () => {
      const { data } = await apiClient.get('/conversations');
      return data.data;
    },
  });

export const useConversation = (id?: string) =>
  useQuery<Conversation>({
    queryKey: ['conversations', id],
    queryFn: async () => {
      const { data } = await apiClient.get(`/conversations/${id}`);
      return data.data;
    },
    enabled: Boolean(id),
  });

export const useSendMessage = (conversationId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: { body: string }) => {
      const { data } = await apiClient.post(`/conversations/${conversationId}/messages`, payload);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
      if (conversationId) {
        queryClient.invalidateQueries({ queryKey: ['conversations', conversationId] });
      }
    },
  });
};

export const useInternalNote = (conversationId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: { body: string }) => {
      const { data } = await apiClient.post(`/conversations/${conversationId}/internal-notes`, payload);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
      if (conversationId) {
        queryClient.invalidateQueries({ queryKey: ['conversations', conversationId] });
      }
    },
  });
};

export const useFlows = () =>
  useQuery<Flow[]>({
    queryKey: ['flows'],
    queryFn: async () => {
      const { data } = await apiClient.get('/flows');
      return data.data;
    },
  });

export const useAnalyticsOverview = () =>
  useQuery({
    queryKey: ['analytics', 'overview'],
    queryFn: async () => {
      const { data } = await apiClient.get('/analytics/overview');
      return data.data;
    },
  });

export const useAnalyticsOperators = () =>
  useQuery({
    queryKey: ['analytics', 'operators'],
    queryFn: async () => {
      const { data } = await apiClient.get('/analytics/operators');
      return data.data;
    },
  });
