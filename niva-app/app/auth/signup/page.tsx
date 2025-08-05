'use client';

import { signIn } from 'next-auth/react';
import { Button } from '@/components/ui/button';

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md space-y-6 text-center">
        <h1 className="text-2xl font-bold">Create your Niva account</h1>
        <p className="text-sm text-gray-600">Choose a sign-up method:</p>

        <div className="space-y-4">
          <Button
            onClick={() => signIn('google', { callbackUrl: '/' })}
            variant="outline"
            className="w-full"
          >
            Continue with Google
          </Button>
          <Button
            onClick={() => signIn('facebook', { callbackUrl: '/' })}
            variant="outline"
            className="w-full"
          >
            Continue with Facebook
          </Button>
          <Button
            onClick={() => signIn('apple', { callbackUrl: '/' })}
            variant="outline"
            className="w-full"
          >
            Continue with Apple
          </Button>
        </div>

        <p className="text-sm mt-6">
          Already have an account?{' '}
          <a href="/auth/signin" className="text-green-700 underline">
            Log in
          </a>
        </p>
      </div>
    </div>
  );
}
