'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Navbar from './Navbar'

export default function ConditionalNavbar() {
  const pathname = usePathname()
  
  // Show only logo on auth pages, profile pages, checkout page, and movie details pages
  const isAuthPage = pathname === '/login' || pathname === '/register' || pathname === '/forgot-password'
  const isCheckoutPage = pathname === '/checkout'
  const isProfilePage = pathname === '/profile'
  const isEditPage = pathname === '/profile/edit'
  const isMovieDetailsPage = pathname?.startsWith('/movie/') && pathname !== '/movie'
  const showOnlyLogo = isAuthPage || isCheckoutPage || isProfilePage || isEditPage || isMovieDetailsPage
  
  if (showOnlyLogo) {
    return (
      <nav className="bg-transparent border-b border-transparent sticky top-0 z-50">
        <div className="w-full px-8 lg:px-16 xl:px-24">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center flex-shrink-0">
              <span className="text-3xl font-bold">
                <span className="text-white">Multi</span>
                <span className="text-red-600">flex</span>
              </span>
            </Link>
            
            {/* Back Button - only on profile pages, not auth pages, checkout, or movie details */}
            {!isAuthPage && !isCheckoutPage && !isMovieDetailsPage && (
              <Link 
                href="/home"
                className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span>Back to Home</span>
              </Link>
            )}
          </div>
        </div>
      </nav>
    )
  }
  
  return <Navbar />
}
