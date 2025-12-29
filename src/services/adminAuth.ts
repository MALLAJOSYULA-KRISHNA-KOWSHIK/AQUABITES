import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { auth } from '../config/firebase';

export const adminAuth = {
  // Register new admin
  register: async (email: string, password: string) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      return result.user;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  },

  // Admin login
  login: async (email: string, password: string) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      return result.user;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  // Admin logout
  logout: async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  },

  // Get current user
  getCurrentUser: (): Promise<User | null> => {
    return new Promise((resolve, reject) => {
      const unsubscribe = onAuthStateChanged(
        auth,
        (user) => {
          unsubscribe();
          resolve(user);
        },
        reject
      );
    });
  },

  // Check if user is admin (you can expand this with custom claims)
  isAdmin: async (user: User | null): Promise<boolean> => {
    if (!user) return false;
    const idTokenResult = await user.getIdTokenResult();
    return idTokenResult.claims.admin === true || user.email === 'admin@aquabites.com';
  },
};

export default adminAuth;
