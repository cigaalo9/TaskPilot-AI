import { supabase, isDemoMode } from './supabase';

// Demo user for when Supabase is not configured
const DEMO_USER = {
  id: 'demo-user-123',
  email: 'john.doe@example.com',
  user_metadata: {
    full_name: 'John Doe',
    avatar_url: null
  }
};

export const authService = {
  // Sign up new user
  async signUp(email, password, fullName) {
    if (isDemoMode) {
      return { 
        data: { user: { ...DEMO_USER, email, user_metadata: { full_name: fullName } } }, 
        error: null 
      };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        }
      }
    });

    return { data, error };
  },

  // Sign in existing user
  async signIn(email, password) {
    if (isDemoMode) {
      return { data: { user: { ...DEMO_USER, email } }, error: null };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    return { data, error };
  },

  // Sign out
  async signOut() {
    if (isDemoMode) {
      return { error: null };
    }

    const { error } = await supabase.auth.signOut();
    return { error };
  },

  // Get current session
  async getSession() {
    if (isDemoMode) {
      return { data: { session: { user: DEMO_USER } }, error: null };
    }

    const { data, error } = await supabase.auth.getSession();
    return { data, error };
  },

  // Get current user
  async getCurrentUser() {
    if (isDemoMode) {
      return { data: { user: DEMO_USER }, error: null };
    }

    const { data, error } = await supabase.auth.getUser();
    return { data, error };
  },

  // Update user profile
  async updateProfile(updates) {
    if (isDemoMode) {
      return { data: { user: { ...DEMO_USER, user_metadata: { ...DEMO_USER.user_metadata, ...updates } } }, error: null };
    }

    const { data, error } = await supabase.auth.updateUser({
      data: updates
    });

    return { data, error };
  },

  // Auth state change listener
  onAuthStateChange(callback) {
    if (isDemoMode) {
      // Simulate initial auth state in demo mode
      setTimeout(() => callback('SIGNED_IN', { user: DEMO_USER }), 0);
      return { data: { subscription: { unsubscribe: () => {} } } };
    }

    return supabase.auth.onAuthStateChange(callback);
  }
};
