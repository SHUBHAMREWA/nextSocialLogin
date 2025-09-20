
"use client";

import Login from '@/app/components/Login/Login'
import React, { useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

const LoginPage = () => { 
  
  const { data: session, status } = useSession();



  console.log('Session status:', status , useSession());
  console.log('Session data:', session);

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
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }


  // Agar user authenticated hai to loading show kar do (redirect ho raha hai)
  if (status === 'authenticated') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
        <div className="text-white text-xl">Redirecting to dashboard...</div>
      </div>
    );
  }

  // Agar user unauthenticated hai tabhi login page show karo
  return (
    <div>
      <Login/>
    </div>
  )
}

export default LoginPage
