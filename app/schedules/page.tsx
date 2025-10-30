'use client'

import Link from 'next/link'
import ThreeBackground from '@/app/components/ThreeBackground'

export default function SchedulesPage() {
  const movies = [
    { id: 1, title: 'THE MUMMY', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/zxkY8byBnCsXodEYpK8tmwEGXBI.jpg' },
    { id: 2, title: 'WONDER WOMAN', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/gfJGlDaHuWimErCr5Ql0I8x9QSy.jpg' },
    { id: 3, title: 'ALIEN: COVENANT', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/zecMELPbU5YMQpC81Z8ImaaXuf9.jpg' },
    { id: 4, title: 'BAYWATCH', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/6HE4xd8zloDqmjMZuhUCCw2UcY1.jpg' },
    { id: 5, title: 'PIRATES OF THE CARIBBEAN', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/xbpSDU3p7OUEfjkfRWeYZgjd0F8.jpg' },
    { id: 6, title: 'TRANSFORMERS 5', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/s5HQf2Gb3lIO2cRcFwNL9sn1o1o.jpg' },
    { id: 7, title: 'PLANET OF THE APES', times: ['11:30', '14:45', '16:05', '18:40', '21:00'], poster: 'https://image.tmdb.org/t/p/w500/kScdQEwS9jPEdnO23XjGAtaoRcT.jpg' },
    { id: 8, title: 'DARK TOWER', times: ['14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/i9GUSgddIqrroubiLsvvMRYyRy0.jpg' },
  ]

  return (
    <main className="min-h-screen bg-black relative">
      <ThreeBackground />
      
      <div className="container mx-auto px-8 lg:px-16 xl:px-24 py-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {movies.map((movie) => (
            <div key={movie.id} className="bg-gray-900 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300">
              <img 
                src={movie.poster} 
                alt={movie.title}
                className="w-full aspect-[2/3] object-cover"
              />
              <div className="p-4">
                <h3 className="text-white font-bold text-sm mb-3 uppercase">{movie.title}</h3>
                <div className="space-y-2">
                  <p className="text-gray-400 text-xs uppercase tracking-wide mb-2">Showtimes:</p>
                  <div className="flex flex-wrap gap-2">
                    {movie.times.map((time, index) => (
                      <Link 
                        key={index}
                        href={`/movie/${movie.id}`}
                        className="bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1.5 rounded transition-colors"
                      >
                        {time}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
