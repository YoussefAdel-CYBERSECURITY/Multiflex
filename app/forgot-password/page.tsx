'use client'

import { useState } from 'react'
import Link from 'next/link'
import ThreeBackground from '@/app/components/ThreeBackground'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // TODO: Implement password reset email API
      console.log('Password reset request for:', email)
      
      // Temporary simulation
      await new Promise(resolve => setTimeout(resolve, 1500))
      setSuccess(true)
      
    } catch (err) {
      setError('An error occurred while sending the reset link')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <main className="min-h-screen bg-black relative flex items-center justify-center">
        <ThreeBackground />
        <div className="container mx-auto px-8 py-12 relative z-20">
          <div className="max-w-md mx-auto bg-gray-900 rounded-lg p-8 border border-gray-800 shadow-2xl">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-900/50 border-2 border-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Check Your Email</h2>
              <p className="text-gray-400 mb-6">
                A password reset link has been sent to
                <br />
                <span className="font-semibold text-white">{email}</span>
              </p>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 mb-6 text-sm text-gray-300">
                <p className="mb-2">Please check your inbox and follow the instructions to reset your password.</p>
                <p className="text-gray-400">Didn&apos;t receive the email? Check your spam folder.</p>
              </div>
              <button
                onClick={() => setSuccess(false)}
                className="text-red-600 hover:text-red-500 font-medium text-sm mb-4 transition-colors"
              >
                Resend
              </button>
              <div>
                <Link
                  href="/login"
                  className="inline-block text-gray-400 hover:text-white text-sm transition-colors"
                >
                  ← Back to Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-black relative flex items-center justify-center">
      <ThreeBackground />
      
      <div className="container mx-auto px-8 py-12 relative z-20">
        <div className="max-w-md mx-auto bg-gray-900 rounded-lg p-8 border border-gray-800 shadow-2xl">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-block mb-6">
              <span className="text-4xl font-bold">
                <span className="text-white">Multi</span>
                <span className="text-red-600">flex</span>
              </span>
            </Link>
            <div className="w-16 h-16 bg-gray-800 border-2 border-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Forgot Password?</h1>
            <p className="text-gray-400">No worries, we&apos;ll send you reset instructions</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-900/50 border border-red-600 text-red-300 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-400 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                placeholder="example@email.com"
              />
              <p className="mt-2 text-sm text-gray-500">
                Enter the email address associated with your account
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-gray-900 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/login"
              className="inline-flex items-center text-sm text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Sign In
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-800">
            <p className="text-center text-sm text-gray-400">
              Need help?{' '}
              <Link href="/support" className="text-red-600 hover:text-red-500 font-medium transition-colors">
                Contact Support
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
