
"use client";

import Register from '@/app/components/Register/Register'
import React, { useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

const RegisterPage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    // Agar user already logged in hai to dashboard redirect kar do
    if (status === 'authenticated') {
      console.log('✅ User already logged in, redirecting to dashboard');
      router.replace('/user/dashboard');
    }
  }, [status, router]);

  // Loading state during session check
  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-500 to-blue-600">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  // Agar user authenticated hai to loading show kar do (redirect ho raha hai)
  if (status === 'authenticated') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-500 to-blue-600">
        <div className="text-white text-xl">Redirecting to dashboard...</div>
      </div>
    );
  }

  // Agar user unauthenticated hai tabhi register page show karo
  return (
    <div>
      <Register/>
    </div>
  )
}

export default RegisterPage
