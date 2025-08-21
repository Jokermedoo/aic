// نظام توجيه بسيط مع دعم تمرير البيانات
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';

type Route = 'home' | 'builder' | 'dashboard' | 'auth';

interface RouterContextType {
  currentRoute: Route;
  routeParams: any;
  routeKey: string;
  navigate: (route: Route, params?: any) => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export const RouterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentRoute, setCurrentRoute] = useState<Route>('home');
  const [routeParams, setRouteParams] = useState<any>(null);
  const [routeKey, setRouteKey] = useState<string>('home');
  const auth = useAuth();

  useEffect(() => {
    // إذا سجل المستخدم دخوله وهو في صفحة المصادقة، انقله إلى لوحة التحكم
    if (auth.user && currentRoute === 'auth') {
      navigate('dashboard');
    }
    // إذا سجل المستخدم خروجه وهو في صفحة محمية، انقله إلى الرئيسية
    if (!auth.user && (currentRoute === 'dashboard' || currentRoute === 'builder')) {
      navigate('home');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth.user, currentRoute]);

  const navigate = (route: Route, params: any = null) => {
    setCurrentRoute(route);
    setRouteParams(params);
    setRouteKey(`${route}-${Date.now()}`); // مفتاح فريد لضمان إعادة التصيير مع التحريك
    window.scrollTo(0, 0); // Scroll to top on navigation
  };

  return (
    <RouterContext.Provider value={{ currentRoute, routeParams, routeKey, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within RouterProvider');
  }
  return context;
};
