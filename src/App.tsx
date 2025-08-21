import React from 'react';
import { RouterProvider, useRouter } from '@/lib/router';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import Header from '@/components/Layout/Header';
import Footer from '@/components/Layout/Footer';
import HomePage from '@/pages/HomePage';
import BuilderPage from '@/pages/BuilderPage';
import DashboardPage from '@/pages/DashboardPage';
import AuthPage from '@/pages/AuthPage';
import { Toaster } from '@/components/ui/sonner';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5,
};

const AppContent: React.FC = () => {
  const { currentRoute, routeKey } = useRouter();
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  const renderPage = () => {
    const isProtected = currentRoute === 'builder' || currentRoute === 'dashboard';
    if (isProtected && !user) {
      return <AuthPage />;
    }
    
    switch (currentRoute) {
      case 'home':
        return <HomePage />;
      case 'builder':
        return <BuilderPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'auth':
        // If user is already logged in, redirect to dashboard
        return user ? <DashboardPage /> : <AuthPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={routeKey}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <Toaster richColors position="bottom-right" />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <RouterProvider>
        <AppContent />
      </RouterProvider>
    </AuthProvider>
  );
}

export default App;
