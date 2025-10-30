'use client'

import { usePathname } from 'next/navigation'
import Footer from './Footer'

export default function ConditionalFooter() {
  const pathname = usePathname()
  
  // Hide footer on auth pages and profile pages
  const isAuthPage = pathname === '/login' || pathname === '/register' || pathname === '/forgot-password'
  const isProfilePage = pathname === '/profile' || pathname === '/profile/edit'
  
  if (isAuthPage || isProfilePage) {
    return null
  }
  
  return <Footer />
}
