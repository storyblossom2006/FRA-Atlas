import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';

export type UserRole = 'ADMIN' | 'STATE_OFFICER' | 'DISTRICT_OFFICER' | 'NGO_USER' | 'PUBLIC_VIEWER';

export interface User {
  id: string;
  username: string;
  role: UserRole;
  displayName: string;
  token: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Role-based permissions
const rolePermissions: Record<UserRole, string[]> = {
  ADMIN: ['read', 'write', 'delete', 'manage_users', 'manage_system', 'export', 'approve'],
  STATE_OFFICER: ['read', 'write', 'export', 'approve', 'assign'],
  DISTRICT_OFFICER: ['read', 'write', 'export', 'verify'],
  NGO_USER: ['read', 'write', 'upload'],
  PUBLIC_VIEWER: ['read']
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Check for stored auth
    const storedToken = localStorage.getItem('fra_token');
    const storedUser = localStorage.getItem('fra_user');
    
    if (storedToken && storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        // Check if token is expired (mock check)
        const tokenData = JSON.parse(atob(storedToken.split('.')[1] || '{}'));
        if (tokenData.exp && tokenData.exp > Date.now() / 1000) {
          setUser(userData);
        } else {
          // Token expired
          localStorage.removeItem('fra_token');
          localStorage.removeItem('fra_user');
        }
      } catch (error) {
        // Invalid stored data
        localStorage.removeItem('fra_token');
        localStorage.removeItem('fra_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simple demo credentials (local authentication)
    const demoCredentials = {
      'admin_demo': { password: 'admin123', role: 'ADMIN' as UserRole, displayName: 'Admin User' },
      'state_demo': { password: 'state123', role: 'STATE_OFFICER' as UserRole, displayName: 'State Officer' },
      'district_demo': { password: 'district123', role: 'DISTRICT_OFFICER' as UserRole, displayName: 'District Officer' },
      'ngo_demo': { password: 'ngo123', role: 'NGO_USER' as UserRole, displayName: 'NGO User' },
      'public_demo': { password: 'public123', role: 'PUBLIC_VIEWER' as UserRole, displayName: 'Public Viewer' }
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const credentials = demoCredentials[username as keyof typeof demoCredentials];
    
    if (credentials && credentials.password === password) {
      // Generate a simple mock token
      const token = btoa(JSON.stringify({
        username,
        role: credentials.role,
        exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 hours
      }));

      const userData: User = {
        id: username,
        username,
        role: credentials.role,
        displayName: credentials.displayName,
        token
      };

      setUser(userData);
      localStorage.setItem('fra_token', token);
      localStorage.setItem('fra_user', JSON.stringify(userData));
      
      toast({
        title: "Login Successful",
        description: `Welcome back, ${credentials.displayName}!`,
      });
      
      setIsLoading(false);
      return true;
    } else {
      toast({
        title: "Login Failed",
        description: "Invalid username or password",
        variant: "destructive",
      });
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fra_token');
    localStorage.removeItem('fra_user');
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
  };

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    return rolePermissions[user.role]?.includes(permission) || false;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
};