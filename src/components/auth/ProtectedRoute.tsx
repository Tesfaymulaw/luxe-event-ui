import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Spinner } from '@/components/ui/spinner';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

interface ProtectedRouteProps {
  requiredRole?: 'admin' | 'attendee' | 'organizer';
}

export const ProtectedRoute = ({ requiredRole }: ProtectedRouteProps) => {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<any>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    let mounted = true;

    const checkAuth = async () => {
      try {
        setLoading(true);
        setError(null);

        const { data: { session: currentSession } } = await supabase.auth.getSession();
        if (!mounted) return;

        setSession(currentSession);

        if (currentSession) {
          // Try to fetch role from users table (source of truth)
          const { data, error: roleError } = await supabase
            .from('users')
            .select('role')
            .eq('id', currentSession.user.id)
            .single();

          if (!mounted) return;

          if (data?.role) {
            setUserRole(String(data.role).toLowerCase().trim());
          } else if (roleError) {
            // Fallback to user metadata role if DB query fails
            console.warn('DB role fetch failed, using metadata fallback:', roleError.message);
            const metadataRole = currentSession.user.user_metadata?.role;
            if (metadataRole) {
              setUserRole(String(metadataRole).toLowerCase().trim());
            } else {
              // Last resort: derive from path
              const pathRole = location.pathname.split('/')[1];
              setUserRole(pathRole === 'admin' ? 'admin' : pathRole === 'organizer' ? 'organizer' : 'attendee');
            }
          }
        }
      } catch (err: any) {
        console.error('Auth check error:', err);
        if (mounted) setError(err.message || 'Failed to verify access');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    // Listen for auth state changes (e.g. after fresh login)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      if (!mounted) return;
      setSession(currentSession);
      if (currentSession) {
        setLoading(true);
        // Re-fetch role on auth change
        (async () => {
          try {
            const { data, error: roleError } = await supabase
              .from('users')
              .select('role')
              .eq('id', currentSession.user.id)
              .single();
            if (!mounted) return;
            if (data?.role) {
              setUserRole(String(data.role).toLowerCase().trim());
            } else {
              const metadataRole = currentSession.user.user_metadata?.role;
              if (metadataRole) setUserRole(String(metadataRole).toLowerCase().trim());
            }
          } catch {
            // ignore
          } finally {
            if (mounted) setLoading(false);
          }
        })();
      } else {
        setUserRole(null);
        setLoading(false);
      }
    });

    checkAuth();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [location.pathname]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-white-off">
        <div className="flex flex-col items-center gap-4">
          <Spinner className="size-12 text-gold-primary" />
          <p className="text-sm text-gray-500 animate-pulse font-medium">Verifying access...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-white-off">
        <div className="flex flex-col items-center gap-4 max-w-md text-center px-4">
          <div className="p-3 bg-red-50 rounded-full">
            <AlertTriangle className="h-8 w-8 text-red-500" />
          </div>
          <h2 className="text-lg font-semibold text-brown-deep">Access Error</h2>
          <p className="text-sm text-gray-500">{error}</p>
          <Button
            onClick={() => { setError(null); setLoading(true); window.location.reload(); }}
            className="bg-gold-primary hover:bg-gold-dark text-white"
          >
            Retry
          </Button>
        </div>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/auth?mode=login" state={{ from: location }} replace />;
  }

  // Role-based access control
  if (requiredRole && userRole && userRole !== requiredRole) {
    // Allow organizers to access attendee routes
    if (requiredRole === 'attendee' && userRole === 'organizer') {
      return <Outlet />;
    }
    // Redirect to the correct dashboard based on the user's actual role
    const correctPath = userRole === 'admin' ? '/admin/dashboard' : userRole === 'organizer' ? '/organizer/dashboard' : '/attendee/dashboard';
    return <Navigate to={correctPath} replace />;
  }

  return <Outlet />;
};