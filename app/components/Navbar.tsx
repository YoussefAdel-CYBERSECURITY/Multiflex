'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState('main')

  return (
    <nav className="bg-transparent border-b border-transparent sticky top-0 z-50">
      <div className="w-full px-8 lg:px-16 xl:px-24">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Left Edge */}
          <Link href="/" className="flex items-center flex-shrink-0">
            <span className="text-3xl font-bold">
              <span className="text-white">Multi</span>
              <span className="text-red-600">flex</span>
            </span>
          </Link>

          {/* Desktop Navigation - Left Side */}
          <div className="hidden lg:flex items-center space-x-16 ml-20">
            <Link 
              href="/home" 
              onClick={() => setActiveMenu('main')}
              className={`font-semibold text-sm uppercase tracking-widest transition-colors duration-500 whitespace-nowrap relative pb-2 ${
                activeMenu === 'main' ? 'text-white' : 'text-gray-500 hover:text-white'
              }`}
            >
              MAIN
              {activeMenu === 'main' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600 transition-all duration-[1500ms] ease-in-out"></span>
              )}
            </Link>
            <Link 
              href="/schedules" 
              onClick={() => setActiveMenu('schedules')}
              className={`font-semibold text-sm uppercase tracking-widest transition-colors duration-500 whitespace-nowrap relative pb-2 ${
                activeMenu === 'schedules' ? 'text-white' : 'text-gray-500 hover:text-white'
              }`}
            >
              SCHEDULES
              {activeMenu === 'schedules' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600 transition-all duration-[1500ms] ease-in-out"></span>
              )}
            </Link>
            <Link 
              href="/tickets" 
              onClick={() => setActiveMenu('tickets')}
              className={`font-semibold text-sm uppercase tracking-widest transition-colors duration-500 whitespace-nowrap relative pb-2 ${
                activeMenu === 'tickets' ? 'text-white' : 'text-gray-500 hover:text-white'
              }`}
            >
              TICKETS
              {activeMenu === 'tickets' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600 transition-all duration-[1500ms] ease-in-out"></span>
              )}
            </Link>
            <Link 
              href="/news" 
              onClick={() => setActiveMenu('news')}
              className={`font-semibold text-sm uppercase tracking-widest transition-colors duration-500 whitespace-nowrap relative pb-2 ${
                activeMenu === 'news' ? 'text-white' : 'text-gray-500 hover:text-white'
              }`}
            >
              NEWS
              {activeMenu === 'news' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600 transition-all duration-[1500ms] ease-in-out"></span>
              )}
            </Link>
            <Link 
              href="/contact" 
              onClick={() => setActiveMenu('contact')}
              className={`font-semibold text-sm uppercase tracking-widest transition-colors duration-500 whitespace-nowrap relative pb-2 ${
                activeMenu === 'contact' ? 'text-white' : 'text-gray-500 hover:text-white'
              }`}
            >
              CONTACT
              {activeMenu === 'contact' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600 transition-all duration-[1500ms] ease-in-out"></span>
              )}
            </Link>
          </div>

          {/* Right Side - User & Sign Out */}
          <div className="flex items-center space-x-6 flex-shrink-0">
            {/* User Profile */}
            <Link href="/profile" className="hidden lg:flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-200">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center border-2 border-gray-600">
                <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <span className="text-sm font-medium">MR. JOHN DOE</span>
            </Link>

            {/* Sign Out Button */}
            <Link href="/login" className="hidden lg:block text-gray-400 hover:text-white text-sm font-medium uppercase tracking-wider transition-colors duration-200">
              SIGN OUT
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-gray-300 hover:text-white transition-colors duration-200 p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-6 border-t border-gray-800">
            <div className="flex flex-col space-y-4">
              <Link href="/home" className="text-white hover:text-red-500 font-medium text-sm uppercase tracking-wider transition-colors duration-200 py-2">
                MAIN
              </Link>
              <Link href="/schedules" className="text-gray-400 hover:text-white font-medium text-sm uppercase tracking-wider transition-colors duration-200 py-2">
                SCHEDULES
              </Link>
              <Link href="/tickets" className="text-gray-400 hover:text-white font-medium text-sm uppercase tracking-wider transition-colors duration-200 py-2">
                TICKETS
              </Link>
              <Link href="/news" className="text-gray-400 hover:text-white font-medium text-sm uppercase tracking-wider transition-colors duration-200 py-2">
                NEWS
              </Link>
              <Link href="/contact" className="text-gray-400 hover:text-white font-medium text-sm uppercase tracking-wider transition-colors duration-200 py-2">
                CONTACT
              </Link>
              <div className="pt-4 border-t border-gray-800">
                <Link href="/login" className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-200 py-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center border-2 border-gray-600">
                    <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium">MR. JOHN DOE</span>
                </Link>
                <Link href="/login" className="text-gray-400 hover:text-white text-sm font-medium uppercase tracking-wider transition-colors duration-200 py-2 block">
                  SIGN OUT
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
