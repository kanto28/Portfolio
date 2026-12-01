import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { domMax, LazyMotion, MotionConfig } from 'framer-motion';
// Polices hébergées avec le site (Fraunces, Inter, Caveat), affichage en « swap »
import '@fontsource-variable/fraunces/full.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import '@fontsource-variable/inter';
import '@fontsource/caveat/600.css';
import '@fontsource/caveat/700.css';
import './i18n';
import './styles/theme.css';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import App from './App.tsx';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
      retry: 2,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          {/* Coupe les animations Framer Motion si le système demande moins de mouvement */}
          <MotionConfig reducedMotion="user">
            {/* Version allégée de Framer Motion : seules les fonctions utilisées sont chargées */}
            <LazyMotion features={domMax} strict>
              <App />
            </LazyMotion>
          </MotionConfig>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
);
