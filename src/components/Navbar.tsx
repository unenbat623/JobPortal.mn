import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { NavLink } from '@/components/NavLink';
import { useAuth } from '@/contexts/AuthContext';
import { Briefcase, LogOut, User, Building2, Shield } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface NavbarProps {
  onAuthClick: () => void;
}

export const Navbar = ({ onAuthClick }: NavbarProps) => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (user?.role === 'admin') return '/admin';
    if (user?.role === 'employer') return '/employer';
    return '/candidate';
  };

  const pageLinks = [
    ['/jobs', 'Ажлын зарууд'],
    ['/companies', 'Компаниуд'],
    ['/pricing', 'Үнийн санал'],
  ].map(([to, label]) => (
    <NavLink
      key={to}
      to={to}
      className="whitespace-nowrap py-3 text-sm font-medium hover:text-primary transition-colors"
      activeClassName="text-primary"
    >
      {label}
    </NavLink>
  ));

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary sm:text-2xl">
            <img src="/icon.svg" alt="" className="h-9 w-9" />
            JobPortal.mn
          </Link>
          <div className="hidden md:flex items-center gap-6">
            {pageLinks}
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" className="gap-2">
                  <User className="h-4 w-4" />
                  <span className="max-w-24 truncate sm:max-w-48">{user?.name}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => navigate(getDashboardLink())}>
                  {user?.role === 'admin' && <Shield className="mr-2 h-4 w-4" />}
                  {user?.role === 'employer' && <Building2 className="mr-2 h-4 w-4" />}
                  {user?.role === 'candidate' && <User className="mr-2 h-4 w-4" />}
                  {user?.role === 'admin' && 'Админ самбар'}
                  {user?.role === 'employer' && 'Ажил олгогч'}
                  {user?.role === 'candidate' && 'Миний самбар'}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Гарах
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button onClick={onAuthClick} variant="secondary" className="bg-white text-purple-600 hover:bg-white/90 font-semibold shadow-md">
              Нэвтрэх<span className="hidden min-[360px]:inline"> / Бүртгүүлэх</span>
            </Button>
          )}
        </div>
      </div>
      <div className="md:hidden border-t px-4 flex justify-between">{pageLinks}</div>
    </nav>
  );
};
