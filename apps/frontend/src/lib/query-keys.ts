/**
 * Centralized query keys for React Query
 * This ensures consistent cache key management across the app
 */

export const queryKeys = {
  health: ['health'] as const,
  
  // Example structure for future queries:
  // users: {
  //   all: ['users'] as const,
  //   lists: () => [...queryKeys.users.all, 'list'] as const,
  //   list: (filters: string) => [...queryKeys.users.lists(), { filters }] as const,
  //   details: () => [...queryKeys.users.all, 'detail'] as const,
  //   detail: (id: string) => [...queryKeys.users.details(), id] as const,
  // },
};
