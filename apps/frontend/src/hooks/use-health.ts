import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../lib/api-client';
import { queryKeys } from '../lib/query-keys';

interface HealthResponse {
  status: string;
  database: 'connected' | 'disconnected';
}

export function useHealth() {
  return useQuery({
    queryKey: queryKeys.health,
    queryFn: async () => {
      const response = await apiClient.get<HealthResponse>('/health');
      if (!response.success || !response.data) {
        throw new Error(response.error || 'Failed to fetch health status');
      }
      return response.data;
    },
    refetchInterval: 30000, // Refetch every 30 seconds
  });
}
