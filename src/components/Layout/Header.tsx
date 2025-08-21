import React from 'react';
import { Button } from '@/components/ui/button';
import { useRouter } from '@/lib/router';
import { useAuth } from '@/contexts/AuthContext';
import { 
  MessageSquare, 
  Code, 
  Home, 
  LayoutDashboard,
  LogOut,
  User,
  Settings
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const Header: React.FC = () => {
  const { currentRoute, navigate } = useRouter();
  const { user, logout } = useAuth();

  const UserNav = () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user?.user_metadata.avatar_url} alt={user?.email} />
            <AvatarFallback>{user?.email?.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">مرحباً</p>
            <p className="text-xs leading-none text-muted-foreground truncate">
              {user?.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => navigate('dashboard')}>
          <LayoutDashboard className="mr-2 h-4 w-4" />
          <span>لوحة التحكم</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings className="mr-2 h-4 w-4" />
          <span>الإعدادات</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={logout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>تسجيل الخروج</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
  
  const AuthButtons = () => (
    <Button onClick={() => navigate('auth')}>
      تسجيل الدخول
    </Button>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* الشعار */}
        <div className="flex items-center space-x-4 rtl:space-x-reverse cursor-pointer" onClick={() => navigate('home')}>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <MessageSquare className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">Chat2Site</span>
        </div>

        {/* قائمة التنقل */}
        <nav className="hidden md:flex items-center space-x-2 rtl:space-x-reverse">
          <Button
            variant={currentRoute === 'home' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => navigate('home')}
          >
            <Home className="h-4 w-4" />
            <span className="ml-2">الرئيسية</span>
          </Button>
          
          <Button
            variant={currentRoute === 'builder' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => navigate('builder')}
          >
            <Code className="h-4 w-4" />
            <span className="ml-2">إنشاء موقع</span>
          </Button>
          
          <Button
            variant={currentRoute === 'dashboard' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => navigate('dashboard')}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span className="ml-2">مشاريعي</span>
          </Button>
        </nav>
        
        {/* مصادقة المستخدم */}
        <div>
          {user ? <UserNav /> : <AuthButtons />}
        </div>
      </div>
    </header>
  );
};

export default Header;
