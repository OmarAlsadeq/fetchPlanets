'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Mail, Facebook, Apple } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc'; // install react-icons for Google logo


export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md space-y-6 text-center">
        <h1 className="text-2xl font-bold">Welcome back to Niva</h1>

        <div className="space-y-4 text-left">
          <Input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            className="w-full bg-yellow-400 text-black font-bold hover:bg-yellow-500 border border-black"
            onClick={() =>
              signIn('credentials', { email, password, callbackUrl })
            }
          >
            Log In with Email
          </Button>
        </div>

        <div className="text-sm text-gray-500 mt-2">— or log in with —</div>

        <div className="space-y-3">
          <Button
            onClick={() => signIn('google', { callbackUrl })}
            variant="outline"
            className="w-full flex items-center gap-2 justify-center"
        >
          <FcGoogle size={18} /> Continue with Google
          </Button>

          <Button
            onClick={() => signIn('facebook', { callbackUrl })}
            variant="outline"
            className="w-full flex items-center gap-2 justify-center"
        >
          <Facebook size={18} className="text-blue-600" /> Continue with Facebook
          </Button>

          <Button
            onClick={() => signIn('apple', { callbackUrl })}
            variant="outline"
            className="w-full flex items-center gap-2 justify-center"
          >
            <Apple size={18} /> Continue with Apple
          </Button>

        </div>

        <p className="text-sm mt-6">
          Don’t have an account?{' '}
          <a href="/auth/signup" className="text-green-700 underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
