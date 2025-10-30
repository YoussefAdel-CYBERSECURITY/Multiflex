'use client'

import ThreeBackground from '@/app/components/ThreeBackground'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

export default function TicketsPage() {
  const [showMovieModal, setShowMovieModal] = useState(false)
  
  const movies = [
    { id: 1, title: 'THE MUMMY', poster: 'https://image.tmdb.org/t/p/w500/zxkY8byBnCsXodEYpK8tmwEGXBI.jpg', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 2, title: 'WONDER WOMAN', poster: 'https://image.tmdb.org/t/p/w500/gfJGlDaHuWimErCr5Ql0I8x9QSy.jpg', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 3, title: 'ALIEN: COVENANT', poster: 'https://image.tmdb.org/t/p/w500/zecMELPbU5YMQpC81Z8ImaaXuf9.jpg', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 4, title: 'BAYWATCH', poster: 'https://image.tmdb.org/t/p/w500/6HE4xd8zloDqmjMZuhUCCw2UcY1.jpg', times: ['14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 5, title: 'GUARDIANS OF THE GALAXY VOL. 2', poster: 'https://image.tmdb.org/t/p/w500/y4MBh0EjBlMuOzv9axM4qJlmhzz.jpg', times: ['11:30', '14:45', '16:05', '18:40', '21:00'] },
    { id: 6, title: 'TRANSFORMERS 5', poster: 'https://image.tmdb.org/t/p/w500/s5HQf2Gb3lIO2cRcFwNL9sn1o1o.jpg', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 7, title: 'PLANET OF THE APES', poster: 'https://image.tmdb.org/t/p/w500/kScdQEwS9jPEdnO23XjGAtaoRcT.jpg', times: ['11:30', '14:45', '16:05', '18:40', '21:00'] },
    { id: 8, title: 'DARK TOWER', poster: 'https://image.tmdb.org/t/p/w500/i9GUSgddIqrroubiLsvvMRYyRy0.jpg', times: ['14:45', '16:05', '18:40', '21:00', '23:15'] },
  ]
  
  return (
    <main className="min-h-screen bg-black relative">
      <ThreeBackground />
      
      <div className="container mx-auto px-8 lg:px-16 xl:px-24 py-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl">
          {/* Standard Ticket */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg p-8 border border-gray-700 hover:border-red-600 transition-all duration-300">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2">Standard Ticket</h3>
              <p className="text-gray-400 mb-6">Regular seating</p>
              <div className="text-5xl font-black text-red-600 mb-6">$12</div>
              <ul className="text-left text-gray-300 space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Standard seating
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Digital projection
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Surround sound
                </li>
              </ul>
              <button 
                onClick={() => setShowMovieModal(true)}
                className="block w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors"
              >
                Select Movie
              </button>
            </div>
          </div>

          {/* VIP Ticket */}
          <div className="bg-gradient-to-br from-red-900 to-gray-900 rounded-lg p-8 border-2 border-red-600 hover:border-red-500 transition-all duration-300 relative">
            <div className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
              PREMIUM
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2">VIP Ticket</h3>
              <p className="text-gray-400 mb-6">Premium experience</p>
              <div className="text-5xl font-black text-red-500 mb-6">$20</div>
              <ul className="text-left text-gray-300 space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Recliner seating
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  4K projection
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Dolby Atmos sound
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Complimentary snacks
                </li>
              </ul>
              <button 
                onClick={() => setShowMovieModal(true)}
                className="block w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors"
              >
                Select Movie
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Movie Selection Modal */}
      {showMovieModal && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-gray-900 rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto relative">
            {/* Close Button */}
            <button
              onClick={() => setShowMovieModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white z-10"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            {/* Modal Content */}
            <div className="p-8">
              <h2 className="text-3xl font-bold text-white mb-8">Select a Movie</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {movies.map((movie) => (
                  <Link 
                    href={`/movie/${movie.id}`} 
                    key={movie.id}
                    className="group cursor-pointer block"
                    onClick={() => setShowMovieModal(false)}
                  >
                    <div className="relative aspect-[2/3] bg-gray-800 rounded overflow-hidden mb-3">
                      <Image 
                        src={movie.poster} 
                        alt={movie.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="text-white font-bold text-xs mb-2 uppercase tracking-wide">{movie.title}</h3>
                    <div className="flex flex-wrap gap-x-2 gap-y-1">
                      {movie.times.slice(0, 3).map((time, timeIndex) => (
                        <span
                          key={timeIndex}
                          className="text-[10px] text-gray-500"
                        >
                          {time}
                        </span>
                      ))}
                      {movie.times.length > 3 && (
                        <span className="text-[10px] text-gray-500">+{movie.times.length - 3}</span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
