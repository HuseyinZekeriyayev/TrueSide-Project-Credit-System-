import { Link, useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Shield, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  variant?: 'default' | 'dashboard';
}

export default function Navbar({ variant = 'default' }: NavbarProps) {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<'user' | 'bank' | 'admin'>('user');

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <Shield className="size-8 text-blue-600" />
            <div className="flex flex-col">
              <span className="text-blue-900">TrustCredit</span>
              <span className="text-xs text-blue-600">Rəqəmsal Mikrokredit</span>
            </div>
          </Link>

          {variant === 'default' ? (
            <div className="flex items-center gap-4">
              <Link to="/#features" className="text-gray-700 hover:text-blue-600 transition-colors">
                Xüsusiyyətlər
              </Link>
              <Link to="/#how-it-works" className="text-gray-700 hover:text-blue-600 transition-colors">
                Necə İşləyir
              </Link>
              <Link to="/#about" className="text-gray-700 hover:text-blue-600 transition-colors">
                Haqqında
              </Link>
              <Link to="/login">
                <Button variant="outline" className="gap-2">
                  <User className="size-4" />
                  Giriş
                </Button>
              </Link>
              <Link to="/register">
                <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
                  Qeydiyyat
                </Button>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                className="gap-2"
                onClick={() => navigate(userType === 'bank' ? '/bank-dashboard' : '/user-dashboard')}
              >
                <LayoutDashboard className="size-4" />
                Panel
              </Button>
              <Button
                variant="ghost"
                className="gap-2"
                onClick={() => navigate('/profile')}
              >
                <User className="size-4" />
                Profil
              </Button>
              <Button
                variant="outline"
                className="gap-2"
                onClick={handleLogout}
              >
                <LogOut className="size-4" />
                Çıxış
              </Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
