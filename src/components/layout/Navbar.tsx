import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LayoutDashboard, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [session, setSession] = useState<any>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/' || location.pathname === '/public';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch auth state
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      if (s) {
        supabase
          .from('users')
          .select('role')
          .eq('id', s.user.id)
          .single()
          .then(({ data }) => {
            if (data?.role) setUserRole(String(data.role).toLowerCase().trim());
          });
      }
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      if (!s) setUserRole(null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUserRole(null);
    navigate('/');
  };

  const dashboardPath = userRole === 'admin'
    ? '/admin/dashboard'
    : userRole === 'organizer'
    ? '/organizer/dashboard'
    : '/attendee/dashboard';

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || !isHome ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <span className={`text-2xl font-bold playfair ${isScrolled || !isHome ? 'text-dark-text' : 'text-white'}`}>
            Natna<span className="text-gold-primary">Event</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-gold-primary ${
                isScrolled || !isHome ? 'text-gray-text' : 'text-white/90'
              }`}
            >
              {link.name}
            </Link>
          ))}
          {session ? (
            <>
              <Link
                to={dashboardPath}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-gold-primary ${
                  isScrolled || !isHome ? 'text-gold-primary' : 'text-gold-light'
                }`}
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-red-400 ${
                  isScrolled || !isHome ? 'text-gray-text' : 'text-white/70'
                }`}
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <Link to="/auth?mode=login">
              <Button className="bg-gold-primary hover:bg-gold-dark text-white rounded-md px-6">
                Login
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gold-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 py-4 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-4 px-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-text hover:text-gold-primary font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            {session ? (
              <>
                <Link
                  to={dashboardPath}
                  className="text-gold-primary hover:text-gold-dark font-medium py-2 flex items-center gap-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>
                <button
                  onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                  className="text-red-500 hover:text-red-600 font-medium py-2 flex items-center gap-2"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <Link to="/auth?mode=login" onClick={() => setIsMobileMenuOpen(false)}>
                <Button className="w-full bg-gold-primary hover:bg-gold-dark text-white mt-2">
                  Login
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}