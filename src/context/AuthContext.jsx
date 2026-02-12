import { createContext, useContext, useReducer, useEffect } from 'react';
import { authService } from '../services/authService';
import toast from 'react-hot-toast';

const AuthContext = createContext();

// Action types
const AUTH_ACTIONS = {
  SET_USER: 'SET_USER',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SIGN_OUT: 'SIGN_OUT',
};

// Initial state
const initialState = {
  user: null,
  loading: true,
  error: null,
};

// Reducer
function authReducer(state, action) {
  switch (action.type) {
    case AUTH_ACTIONS.SET_USER:
      return {
        ...state,
        user: action.payload,
        loading: false,
        error: null,
      };
    case AUTH_ACTIONS.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };
    case AUTH_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false,
      };
    case AUTH_ACTIONS.SIGN_OUT:
      return {
        ...state,
        user: null,
        loading: false,
        error: null,
      };
    default:
      return state;
  }
}

// Provider component
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    // Check for existing session on mount
    checkSession();

    // Listen for auth state changes
    const { data: { subscription } } = authService.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
        dispatch({ type: AUTH_ACTIONS.SET_USER, payload: session?.user });
      } else if (event === 'SIGNED_OUT') {
        dispatch({ type: AUTH_ACTIONS.SIGN_OUT });
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function checkSession() {
    try {
      const { data, error } = await authService.getSession();
      
      if (error) throw error;
      
      dispatch({ 
        type: AUTH_ACTIONS.SET_USER, 
        payload: data.session?.user || null 
      });
    } catch (error) {
      console.error('Session check error:', error);
      dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: error.message });
    }
  }

  async function signUp(email, password, fullName) {
    dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });
    
    try {
      const { data, error } = await authService.signUp(email, password, fullName);
      
      if (error) throw error;
      
      dispatch({ type: AUTH_ACTIONS.SET_USER, payload: data.user });
      toast.success('Account created successfully!');
      return { success: true };
    } catch (error) {
      dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: error.message });
      toast.error(error.message || 'Failed to create account');
      return { success: false, error: error.message };
    }
  }

  async function signIn(email, password) {
    dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });
    
    try {
      const { data, error } = await authService.signIn(email, password);
      
      if (error) throw error;
      
      dispatch({ type: AUTH_ACTIONS.SET_USER, payload: data.user });
      toast.success('Welcome back!');
      return { success: true };
    } catch (error) {
      dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: error.message });
      toast.error(error.message || 'Failed to sign in');
      return { success: false, error: error.message };
    }
  }

  async function signOut() {
    try {
      const { error } = await authService.signOut();
      
      if (error) throw error;
      
      dispatch({ type: AUTH_ACTIONS.SIGN_OUT });
      toast.success('Signed out successfully');
    } catch (error) {
      toast.error(error.message || 'Failed to sign out');
    }
  }

  async function updateProfile(updates) {
    try {
      const { data, error } = await authService.updateProfile(updates);
      
      if (error) throw error;
      
      dispatch({ type: AUTH_ACTIONS.SET_USER, payload: data.user });
      toast.success('Profile updated successfully!');
      return { success: true };
    } catch (error) {
      toast.error(error.message || 'Failed to update profile');
      return { success: false, error: error.message };
    }
  }

  const value = {
    user: state.user,
    loading: state.loading,
    error: state.error,
    signUp,
    signIn,
    signOut,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
