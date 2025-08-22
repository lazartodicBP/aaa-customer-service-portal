import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    // TODO: Check authentication status
    // For now, assume authenticated
    setIsAuthenticated(true);
    setUser({
      id: '1',
      name: 'Agent Smith',
      role: 'AGENT'
    });
  }, []);

  const login = async (credentials: any) => {
    // TODO: Implement login
    setIsAuthenticated(true);
    router.push('/new-sale');
  };

  const logout = async () => {
    // TODO: Implement logout
    setIsAuthenticated(false);
    setUser(null);
    router.push('/');
  };

  return {
    isAuthenticated,
    user,
    login,
    logout
  };
}