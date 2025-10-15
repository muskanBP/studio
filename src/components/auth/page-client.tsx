'use client';
import { useAuth, useUser } from '@/firebase';
import { initiateEmailSignIn, initiateEmailSignUp } from '@/firebase/non-blocking-login';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { signOut } from 'firebase/auth';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function AuthPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const { toast } = useToast();
  
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const handleLogin = () => {
    initiateEmailSignIn(auth, loginEmail, loginPassword);
    toast({ title: "Logging in...", description: "Please wait a moment." });
  };
  
  const handleSignup = () => {
    if (signupPassword.length < 6) {
      toast({
        variant: 'destructive',
        title: 'Weak Password',
        description: 'Your password must be at least 6 characters long.',
      });
      return;
    }
    initiateEmailSignUp(auth, signupEmail, signupPassword);
     toast({ title: "Creating account...", description: "Welcome to the app!" });
  };

  const handleLogout = () => {
    if (!auth) return;
    signOut(auth);
    toast({ title: "Logged out." });
  };

  if (isUserLoading) {
    return <p>Loading account details...</p>;
  }

  if (user) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold font-headline">My Account</h1>
        <Card>
          <CardHeader>
            <CardTitle>Welcome, {user.displayName || user.email}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>Email: {user.email}</p>
            <Button onClick={handleLogout} variant="destructive">Logout</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center mt-8">
      <Tabs defaultValue="login" className="w-[400px]">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="signup">Sign Up</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle>Login to Your Account</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <Input id="login-email" type="email" placeholder="m@example.com" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <Input id="login-password" type="password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} />
              </div>
              <Button onClick={handleLogin} className="w-full btn-gradient text-white">Login</Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="signup">
          <Card>
            <CardHeader>
              <CardTitle>Create a New Account</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-email">Email</Label>
                <Input id="signup-email" type="email" placeholder="m@example.com" value={signupEmail} onChange={e => setSignupEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <Input id="signup-password" type="password" value={signupPassword} onChange={e => setSignupPassword(e.target.value)} />
              </div>
              <Button onClick={handleSignup} className="w-full btn-gradient text-white">Sign Up</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
