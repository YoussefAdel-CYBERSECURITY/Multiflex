'use client'

import Link from 'next/link'
import Image from 'next/image'
import ThreeBackground from '@/app/components/ThreeBackground'
import { useUser } from '@/app/contexts/UserContext'

export default function ProfilePage() {
  const { user } = useUser()

  const bookingHistory = [
    { id: 1, movie: 'Spider-Man: Homecoming', date: 'Oct 28, 2025', time: '18:40', seat: 'A12', price: '$20' },
    { id: 2, movie: 'Thor: Ragnarok', date: 'Oct 25, 2025', time: '21:00', seat: 'B8', price: '$20' },
    { id: 3, movie: 'Wonder Woman', date: 'Oct 20, 2025', time: '14:45', seat: 'C15', price: '$12' },
    { id: 4, movie: 'The Mummy', date: 'Oct 15, 2025', time: '16:05', seat: 'D10', price: '$12' },
  ]

  const favoriteMovies = [
    { title: 'Spider-Man: Homecoming', poster: 'https://image.tmdb.org/t/p/w500/c24sv2weTHPsmDa7jEMN0m2P3RT.jpg' },
    { title: 'Thor: Ragnarok', poster: 'https://image.tmdb.org/t/p/w500/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg' },
    { title: 'Wonder Woman', poster: 'https://image.tmdb.org/t/p/w500/gfJGlDaHuWimErCr5Ql0I8x9QSy.jpg' },
    { title: 'Blade Runner 2049', poster: 'https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg' },
  ]

  return (
    <main className="min-h-screen bg-black relative">
      <ThreeBackground />
      
      <div className="container mx-auto px-8 lg:px-16 xl:px-24 py-12 relative z-20">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-lg p-8 mb-8 border border-gray-700">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Avatar */}
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center border-4 border-red-600 text-6xl">
              {user.avatar}
            </div>
            
            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-black text-white mb-2">{user.name}</h1>
              <p className="text-red-600 font-semibold text-lg mb-4">{user.membershipType}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>{user.phone}</span>
                </div>
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Member since {user.memberSince}</span>
                </div>
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span>{user.points} Reward Points</span>
                </div>
              </div>
            </div>

            {/* Edit Button */}
            <div>
              <Link href="/profile/edit" className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-block">
                Edit Profile
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking History */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-black text-white mb-6">Booking History</h2>
            <div className="space-y-4">
              {bookingHistory.map((booking) => (
                <div key={booking.id} className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-red-600 transition-colors">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h3 className="text-white font-bold text-lg mb-2">{booking.movie}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {booking.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {booking.time}
                        </span>
                        <span>Seat: {booking.seat}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-red-600">{booking.price}</p>
                      <button className="text-gray-400 hover:text-white text-sm mt-2 transition-colors">
                        View Ticket
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Favorite Movies */}
          <div>
            <h2 className="text-3xl font-black text-white mb-6">Favorite Movies</h2>
            <div className="grid grid-cols-2 gap-4">
              {favoriteMovies.map((movie, index) => (
                <div key={index} className="group cursor-pointer">
                  <div className="relative aspect-[2/3] bg-gray-900 rounded-lg overflow-hidden">
                    <Image 
                      src={movie.poster} 
                      alt={movie.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-2 left-2 right-2">
                        <p className="text-white text-xs font-bold line-clamp-2">{movie.title}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="mt-8 bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h3 className="text-white font-bold text-lg mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-gray-300">
                  <span>Total Bookings</span>
                  <span className="text-red-600 font-bold">24</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Movies Watched</span>
                  <span className="text-red-600 font-bold">18</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Total Spent</span>
                  <span className="text-red-600 font-bold">$368</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Favorite Genre</span>
                  <span className="text-red-600 font-bold">Action</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
