import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AuthForm } from '../components/auth/AuthForm';
import { CheckSquare } from 'lucide-react';
import { useEffect } from 'react';

export function Auth() {
  const navigate = useNavigate();
  const { user, signIn, signUp } = useAuth();

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleAuth = async (values, isSignIn) => {
    if (isSignIn) {
      const result = await signIn(values.email, values.password);
      if (result.success) {
        navigate('/dashboard');
      }
    } else {
      const result = await signUp(values.email, values.password, values.fullName);
      if (result.success) {
        navigate('/dashboard');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-purple-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-primary-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <CheckSquare className="w-8 h-8 text-white" />
          </div>
        </div>

        {/* Auth Form */}
        <div className="bg-white rounded-2xl shadow-xl border border-dark-200 p-8">
          <AuthForm onSubmit={handleAuth} />
        </div>

        {/* Back to home */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/')}
            className="text-sm text-dark-600 hover:text-dark-900"
          >
            ← Back to home
          </button>
        </div>
      </div>
    </div>
  );
}
