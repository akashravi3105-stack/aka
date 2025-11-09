import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const UserProfile: React.FC = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>User Profile</CardTitle>
        <CardDescription>Your account information</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={user.photoURL || undefined} alt={user.displayName || user.email || ''} />
            <AvatarFallback>
              {user.displayName 
                ? user.displayName.charAt(0).toUpperCase() 
                : user.email?.charAt(0).toUpperCase() || 'U'}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold">{user.displayName || 'User'}</h3>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4">
          <div>
            <p className="text-sm font-medium">User ID</p>
            <p className="text-sm text-muted-foreground truncate">{user.uid}</p>
          </div>
          <div>
            <p className="text-sm font-medium">Verified</p>
            <p className="text-sm text-muted-foreground">
              {user.emailVerified ? 'Yes' : 'No'}
            </p>
          </div>
        </div>
        
        <Button 
          variant="destructive" 
          className="w-full mt-4" 
          onClick={handleLogout}
        >
          Log Out
        </Button>
      </CardContent>
    </Card>
  );
};