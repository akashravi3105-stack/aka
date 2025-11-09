import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { User } from 'lucide-react';

export const AuthNavLink: React.FC = () => {
  const { user } = useAuth();

  return (
    <Link to="/auth">
      <Button variant="ghost" size="sm" className="flex items-center gap-2">
        <User className="w-4 h-4" />
        {user ? 'Profile' : 'Login'}
      </Button>
    </Link>
  );
};