import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { Layout } from '../../components/layout/Layout';
import { Input, Button, Alert } from '../../components/ui/index';
import { useAuth } from '../../contexts/AuthContext';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const from = (location.state as { from?: Location })?.from?.pathname || '/dashboard';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        navigate(from, { replace: true });
      } else {
        setError('Invalid email or password. Try demo@academichub.com');
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setEmail('demo@academichub.com');
    setPassword('demo');
    setLoading(true);
    
    const success = await login('demo@academichub.com', 'demo');
    if (success) {
      navigate(from, { replace: true });
    }
    setLoading(false);
  };

  return (
    <Layout hideFooter>
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <span className="font-display font-bold text-2xl text-white">
                Academic<span className="text-primary-400">Hub</span>
              </span>
            </Link>
            <h1 className="text-2xl font-display font-bold text-white mb-2">
              Welcome back
            </h1>
            <p className="text-surface-400">
              Sign in to access your saved opportunities
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-surface-800/50 border border-surface-700/50 rounded-2xl p-6 md:p-8">
            {error && (
              <Alert variant="error" icon={<AlertCircle className="w-4 h-4" />}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 mt-4">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                leftIcon={<Mail className="w-4 h-4" />}
                required
              />

              <div>
                <Input
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  leftIcon={<Lock className="w-4 h-4" />}
                  required
                />
                <div className="flex justify-end mt-2">
                  <Link
                    to="/forgot-password"
                    className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
              </div>

              <Button
                type="submit"
                loading={loading}
                className="w-full"
                size="lg"
              >
                Sign In
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-surface-700" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-surface-800/50 text-surface-400">or</span>
              </div>
            </div>

            <Button
              variant="secondary"
              onClick={handleDemoLogin}
              className="w-full"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Try Demo Account
            </Button>

            <p className="text-center text-sm text-surface-400 mt-6">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="text-primary-400 hover:text-primary-300 font-medium transition-colors"
              >
                Sign up for free
              </Link>
            </p>
          </div>

          {/* Demo Info */}
          <div className="mt-6 p-4 bg-primary-500/10 border border-primary-500/20 rounded-xl">
            <p className="text-sm text-primary-300 text-center">
              <strong>Demo credentials:</strong> demo@academichub.com / any password
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

