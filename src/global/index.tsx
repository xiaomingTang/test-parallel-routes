import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter'

export function Providers({ children }: { children: React.ReactNode }) {
  return <AppRouterCacheProvider>{children}</AppRouterCacheProvider>
}
