import React from 'react';
import { AuthForm } from '@/components/AuthForm';
import { UserProfile } from '@/components/UserProfile';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const AuthPage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted p-4">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Welcome to Hungry Hero</CardTitle>
            <CardDescription>
              {user 
                ? 'Manage your account' 
                : 'Sign in to discover personalized food recommendations'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {user ? <UserProfile /> : <AuthForm />}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AuthPage;