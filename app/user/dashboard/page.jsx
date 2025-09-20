"use client";

import React, { useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'

const DashboardPage = () => {

  const { data: session, status } = useSession();
  const router = useRouter();
   
  
  console.log('Session status:', status);
  console.log('Session data:', session);

  useEffect(() => {
    // Agar user logged in nahi hai to login page redirect kar do
    if (status === 'unauthenticated') {
      console.log('❌ User not logged in, redirecting to login');
      router.replace('/login');
    }
  }, [status, router]);

  // Loading state during session check
  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-500 to-pink-600">
        <div className="text-white text-xl">Loading dashboard...</div>
      </div>
    );
  }

  // Agar user unauthenticated hai to loading show kar do (redirect ho raha hai)
  if (status === 'unauthenticated') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-red-500 to-orange-600">
        <div className="text-white text-xl">Redirecting to login...</div>
      </div>
    );
  }

  // Logout function
  const handleLogout = async () => {
    await signOut({ 
      callbackUrl: '/login',
      redirect: true 
    });
  };

  // Dashboard content (sirf authenticated users ke liye)
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              📊 Dashboard
            </h1>
            <p className="text-gray-600">Welcome back, {session?.user?.name || 'User'}!</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
          >
            Logout
          </button>
        </div>

        {/* User Info Card */}
        <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">User Information</h2>
          <div className="space-y-3">
            <div className="flex items-center">
              <span className="font-medium text-gray-700 w-20">👤 Name:</span>
              <span className="text-gray-800">{session?.user?.name || 'N/A'}</span>
            </div>
            <div className="flex items-center">
              <span className="font-medium text-gray-700 w-20">📧 Email:</span>
              <span className="text-gray-800">{session?.user?.email || 'N/A'}</span>
            </div>
            <div className="flex items-center">
              <span className="font-medium text-gray-700 w-20">🆔 ID:</span>
              <span className="text-gray-800 text-sm">{session?.user?.id || 'N/A'}</span>
            </div>
            {session?.user?.image && (
              <div className="flex items-center">
                <span className="font-medium text-gray-700 w-20">🖼️ Image:</span>
                <img 
                  src={session.user.image} 
                  alt="Profile" 
                  className="w-12 h-12 rounded-full border-2 border-gray-300"
                />
              </div>
            )}
          </div>
        </div>

        {/* Success Message */}
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
          <div className="flex items-center">
            <span className="text-green-500 mr-2">✅</span>
            <span className="font-medium">Login successful!</span>
          </div>
          <p className="text-sm mt-1">You are now authenticated and can access protected content.</p>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
