import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { LogOut, User, Bell, Menu, X } from 'lucide-react';
import { toast } from 'sonner';

export function OrganizerLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Logged out successfully');
      navigate('/auth?mode=login');
    }
  };

  const navLinks = [
    { name: 'Dashboard', path: '/organizer/dashboard', icon: 'bi-speedometer2' },
    { name: 'My Events', path: '/organizer/events', icon: 'bi-calendar-event' },
    { name: 'Create Event', path: '/organizer/create-event', icon: 'bi-plus-circle' },
    { name: 'Analytics', path: '/organizer/analytics', icon: 'bi-graph-up' },
    { name: 'Settings', path: '/organizer/settings', icon: 'bi-gear' },
  ];

  return (
    <div className="min-h-screen bg-white-off flex">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-brown-deep text-white fixed h-full z-40">
        <div className="p-6 border-b border-white/10">
          <NavLink to="/" className="text-xl font-bold playfair">
            Natna<span className="text-gold-primary">Event</span>
            <span className="block text-[10px] text-gold-light tracking-[0.2em] uppercase mt-1">Organizer Portal</span>
          </NavLink>
        </div>
        <nav className="flex-grow p-4 space-y-2 mt-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-gold-primary text-white shadow-lg shadow-gold-primary/20'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <i className={`bi ${link.icon} text-lg`}></i>
              <span className="font-medium">{link.name}</span>
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-white/70 hover:text-red-400 transition-colors rounded-lg hover:bg-white/5"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-brown-deep text-white z-50 transition-transform duration-300 lg:hidden ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <NavLink to="/" className="text-xl font-bold playfair">
            Natna<span className="text-gold-primary">Event</span>
          </NavLink>
          <button onClick={() => setIsSidebarOpen(false)} className="text-white/70 hover:text-white">
            <X size={24} />
          </button>
        </div>
        <nav className="p-4 space-y-2 mt-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-gold-primary text-white'
                    : 'text-white/70 hover:bg-white/5'
                }`
              }
            >
              <i className={`bi ${link.icon} text-lg`}></i>
              <span className="font-medium">{link.name}</span>
            </NavLink>
          ))}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-white/70 hover:text-red-400 transition-colors mt-auto rounded-lg hover:bg-white/5"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-grow flex flex-col lg:ml-64">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30">
          <button
            className="lg:hidden text-brown-deep"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu size={24} />
          </button>

          <div className="hidden md:block text-gold-primary">
            <h2 className="text-lg font-semibold playfair">Organizer Console</h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-gray-500 hover:text-gold-primary transition-colors p-2">
              <Bell size={20} />
            </button>
            <div className="h-8 w-px bg-gray-200 mx-1"></div>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-brown-deep leading-none">Event Organizer</p>
                <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-wider">Organizer</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-gold-light flex items-center justify-center border border-gold-primary/30">
                <User size={20} className="text-gold-primary" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-grow p-4 md:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}