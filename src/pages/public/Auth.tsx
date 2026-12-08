import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Eye, EyeOff, Mail, Lock, User, Briefcase, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

export function Auth() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [signupRole, setSignupRole] = useState<'attendee' | 'organizer'>('attendee');
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'login';

  const setMode = (newMode: 'login' | 'signup') => {
    setSearchParams({ mode: newMode });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.target as HTMLFormElement);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;

      // Fetch role from database source of truth
      const { data: userData, error: roleError } = await supabase
        .from('users')
        .select('role')
        .eq('id', data.user.id)
        .single();

      if (!roleError && userData?.role) {
        const role = String(userData.role).toLowerCase().trim();
        if (role === 'admin') {
          toast.success('Login successful as Admin!');
          navigate('/admin/dashboard', { replace: true });
        } else if (role === 'organizer') {
          toast.success('Welcome back, Organizer!');
          navigate('/organizer/dashboard', { replace: true });
        } else {
          toast.success('Welcome back!');
          navigate('/attendee/dashboard', { replace: true });
        }
      } else {
        // Fallback: check user_metadata.role
        const metaRole = String(data.user?.user_metadata?.role || '').toLowerCase().trim();
        if (metaRole === 'admin') {
          navigate('/admin/dashboard', { replace: true });
        } else if (metaRole === 'organizer') {
          navigate('/organizer/dashboard', { replace: true });
        } else {
          toast.success('Login successful!');
          navigate('/attendee/dashboard', { replace: true });
        }
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to login');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.target as HTMLFormElement);
    const fullName = formData.get('fullname') as string;
    const email = formData.get('signup-email') as string;
    const password = formData.get('signup-password') as string;

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName.trim(),
            role: signupRole
          }
        }
      });
      if (error) throw error;

      if (data.user) {
        // Defensive client-side upserts (trigger should handle this, but just in case)
        try {
          await supabase
            .from('users')
            .upsert({ id: data.user.id, role: signupRole }, { onConflict: 'id' });
        } catch { /* trigger already handled */ }

        try {
          await supabase
            .from('profiles')
            .upsert({ id: data.user.id, full_name: fullName.trim() }, { onConflict: 'id' });
        } catch { /* trigger already handled */ }

        // If session exists immediately (email confirmation disabled), navigate
        if (data.session) {
          toast.success("Account created successfully!");
          const redirectPath = signupRole === 'organizer' ? '/organizer/dashboard' : '/attendee/dashboard';
          navigate(redirectPath, { replace: true });
        } else {
          toast.success("Account created! Please check your email to confirm your address.");
        }
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to create account");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 bg-white-off flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="bg-gold-primary p-8 text-center text-white">
          <h2 className="text-3xl font-bold playfair mb-2">Welcome to Natna</h2>
          <p className="text-white/80 inter text-sm">Join Ethiopia's premier event platform</p>
        </div>

        {/* Admin Quick Login - Hidden by default, expandable for testing */}
        <details className="px-8 pt-2">
          <summary className="text-xs text-gray-400 cursor-pointer hover:text-gold-primary transition-colors flex items-center gap-1.5">
            <ShieldCheck size={12} />
            Admin Access
          </summary>
          <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-[11px] text-amber-700 mb-2 font-medium">Use an admin account to test role-based routing</p>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setIsLoading(true);
                const formData = new FormData(e.target as HTMLFormElement);
                try {
                  const { data, error } = await supabase.auth.signInWithPassword({
                    email: formData.get('admin-email') as string,
                    password: formData.get('admin-password') as string,
                  });
                  if (error) throw error;
                  const { data: uData } = await supabase
                    .from('users')
                    .select('role')
                    .eq('id', data.user.id)
                    .single();
                  const role = String(uData?.role || data.user?.user_metadata?.role || '').toLowerCase().trim();
                  if (role === 'admin') {
                    toast.success('Admin login successful!');
                    navigate('/admin/dashboard', { replace: true });
                  } else {
                    toast.error('This account does not have admin privileges');
                    await supabase.auth.signOut();
                  }
                } catch (err: any) {
                  toast.error(err.message || 'Login failed');
                } finally {
                  setIsLoading(false);
                }
              }}
              className="flex gap-2"
            >
              <input name="admin-email" type="email" placeholder="admin@email.com" className="flex-1 text-xs px-2 py-1.5 border border-amber-300 rounded bg-white/80" required />
              <input name="admin-password" type="password" placeholder="Password" className="flex-1 text-xs px-2 py-1.5 border border-amber-300 rounded bg-white/80" required />
              <Button
                type="submit"
                disabled={isLoading}
                className="bg-amber-600 hover:bg-amber-700 text-white text-xs px-3 py-1.5 h-auto rounded"
              >
                Login
              </Button>
            </form>
          </div>
        </details>

        {mode === 'login' ? (
          <div className="p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <Input id="email" name="email" type="email" placeholder="name@example.com" className="pl-10 h-12" required />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <a href="#" className="text-xs text-gold-primary hover:underline">Forgot password?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <Input 
                    id="password" 
                    name="password"
                    type={showPassword ? 'text' : 'password'} 
                    className="pl-10 pr-10 h-12" 
                    required 
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gold-primary"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="remember" />
                <Label htmlFor="remember" className="text-sm font-normal text-gray-text">Keep me logged in</Label>
              </div>

              <Button disabled={isLoading} className="w-full h-12 bg-gold-primary hover:bg-gold-dark text-white font-bold text-lg rounded-md">
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>

              <div className="text-center pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-text">
                  Don't you have an account?{' '}
                  <button 
                    type="button" 
                    onClick={() => setMode('signup')} 
                    className="text-gold-primary font-semibold hover:underline"
                  >
                    create here
                  </button>
                </p>
              </div>
            </form>
          </div>
        ) : (
          <div className="p-8">
            <form onSubmit={handleSignup} className="space-y-5">
              {/* Role Selector */}
              <div className="space-y-2">
                <Label>I want to join as</Label>
                <div className="flex rounded-lg border border-gray-200 p-1 bg-gray-50/50 gap-1">
                  <button
                    type="button"
                    onClick={() => setSignupRole('attendee')}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${
                      signupRole === 'attendee'
                        ? 'bg-white shadow-sm text-gold-primary border border-gold-primary/20'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <User size={16} />
                    <span>Attendee</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSignupRole('organizer')}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${
                      signupRole === 'organizer'
                        ? 'bg-white shadow-sm text-gold-primary border border-gold-primary/20'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <Briefcase size={16} />
                    <span>Organizer</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fullname">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <Input id="fullname" name="fullname" placeholder="John Doe" className="pl-10 h-12" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <Input id="signup-email" name="signup-email" type="email" placeholder="name@example.com" className="pl-10 h-12" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <Input 
                    id="signup-password" 
                    name="signup-password"
                    type={showPassword ? 'text' : 'password'} 
                    className="pl-10 pr-10 h-12" 
                    required 
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gold-primary"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <Checkbox id="terms" required />
                <Label htmlFor="terms" className="text-xs font-normal text-gray-text leading-tight">
                  I agree to the <a href="#" className="text-gold-primary hover:underline">Terms of Service</a> and <a href="#" className="text-gold-primary hover:underline">Privacy Policy</a>
                </Label>
              </div>

              <Button disabled={isLoading} className="w-full h-12 bg-gold-primary hover:bg-gold-dark text-white font-bold text-lg rounded-md">
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </Button>

              <div className="text-center pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-text">
                  Already have you an account?{' '}
                  <button 
                    type="button" 
                    onClick={() => setMode('login')} 
                    className="text-gold-primary font-semibold hover:underline"
                  >
                    Login here
                  </button>
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}