"use client";

import React, { useEffect } from 'react';
import { ThemeProvider } from 'next-themes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';

const queryClient = new QueryClient();

export default function Providers({ children }: { children: React.ReactNode }) {
  // Supabase refreshes its auth token in the background on every page that loads
  // the client. When a browser extension or an offline connection blocks that
  // request, the refresh rejects with "Failed to fetch". It has no user-facing
  // effect, but otherwise bubbles up as an unhandled rejection — and the Next.js
  // dev error overlay. Swallow only that specific case; real app fetches handle
  // their own errors and are left alone.
  useEffect(() => {
    const onRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason as { message?: string; stack?: string } | undefined;
      const text = `${reason?.message ?? reason ?? ''} ${reason?.stack ?? ''}`;
      const isNetworkFailure = /Failed to fetch|NetworkError|Load failed/i.test(text);
      const fromSupabaseAuth = /auth-js|GoTrueClient|_(refreshAccessToken|callRefreshToken)/i.test(text);
      if (isNetworkFailure && fromSupabaseAuth) {
        event.preventDefault();
        console.warn('Supabase auth token refresh failed (often a browser extension or offline connection). Ignoring.');
      }
    };
    window.addEventListener('unhandledrejection', onRejection);
    return () => window.removeEventListener('unhandledrejection', onRejection);
  }, []);

  return (
    <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false} storageKey="fl-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          {children}
          <Toaster />
          <Sonner />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
