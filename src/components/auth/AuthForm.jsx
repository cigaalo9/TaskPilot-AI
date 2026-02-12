import { useState } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Mail, Lock, User } from 'lucide-react';
import { useForm } from '../../hooks/useForm';

export function AuthForm({ mode = 'signin', onSubmit }) {
  const [isSignIn, setIsSignIn] = useState(mode === 'signin');

  const { values, handleChange, handleSubmit, isSubmitting } = useForm(
    {
      email: '',
      password: '',
      fullName: '',
    },
    async (formValues) => {
      await onSubmit(formValues, isSignIn);
    }
  );

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-display font-bold text-dark-900 mb-2">
          {isSignIn ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-dark-600">
          {isSignIn
            ? 'Sign in to manage your tasks'
            : 'Get started with TaskPilot AI'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isSignIn && (
          <Input
            name="fullName"
            label="Full Name"
            value={values.fullName}
            onChange={handleChange}
            placeholder="John Doe"
            icon={<User className="w-5 h-5" />}
            required={!isSignIn}
          />
        )}

        <Input
          type="email"
          name="email"
          label="Email"
          value={values.email}
          onChange={handleChange}
          placeholder="john@example.com"
          icon={<Mail className="w-5 h-5" />}
          required
        />

        <Input
          type="password"
          name="password"
          label="Password"
          value={values.password}
          onChange={handleChange}
          placeholder="••••••••"
          icon={<Lock className="w-5 h-5" />}
          required
        />

        <Button type="submit" className="w-full" loading={isSubmitting}>
          {isSignIn ? 'Sign In' : 'Create Account'}
        </Button>
      </form>

      <div className="mt-6 text-center">
        <button
          onClick={() => setIsSignIn(!isSignIn)}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          {isSignIn
            ? "Don't have an account? Sign up"
            : 'Already have an account? Sign in'}
        </button>
      </div>
    </div>
  );
}
