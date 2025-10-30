'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ThreeBackground from '@/app/components/ThreeBackground'

// Mock data for featured movies
const featuredMovies = [
  { id: 1, name: 'The Dark Knight', price: 12.99, category: 'Action', rating: 9.0 },
  { id: 2, name: 'Inception', price: 14.99, category: 'Sci-Fi', rating: 8.8 },
  { id: 3, name: 'Interstellar', price: 13.99, category: 'Sci-Fi', rating: 8.7 },
  { id: 4, name: 'Pulp Fiction', price: 11.99, category: 'Crime', rating: 8.9 },
]

const genres = [
  { name: 'Action Movies', slug: 'action', count: 245, icon: '💥' },
  { name: 'Sci-Fi Movies', slug: 'sci-fi', count: 182, icon: '🚀' },
  { name: 'Horror Movies', slug: 'horror', count: 156, icon: '👻' },
  { name: 'Comedy Movies', slug: 'comedy', count: 198, icon: '😂' },
]

// Generate dates for the next 14 days
const generateDates = () => {
  const dates = []
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
  const today = new Date()
  
  for (let i = 0; i < 14; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    dates.push({
      day: days[date.getDay()],
      date: date.getDate(),
      fullDate: date.toISOString().split('T')[0]
    })
  }
  return dates
}

// Available time slots
const timeSlots = [
  '09:00', '10:30', '11:45', '12:15', '13:00', '14:45', '15:30', '16:45', '18:00', '19:30', '21:00', '22:30'
]

export default function HomePage() {
  const router = useRouter()
  const [selectedDate, setSelectedDate] = useState(0)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [dateStartIndex, setDateStartIndex] = useState(0)
  const [timeStartIndex, setTimeStartIndex] = useState(0)
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [visibleMovies, setVisibleMovies] = useState(8)
  const [searchQuery, setSearchQuery] = useState('')
  
  const dates = generateDates()
  const visibleDates = dates.slice(dateStartIndex, dateStartIndex + 5)
  const visibleTimes = timeSlots.slice(timeStartIndex, timeStartIndex + 5)

  const handlePrevDates = () => {
    if (dateStartIndex > 0) {
      setDateStartIndex(dateStartIndex - 1)
    }
  }

  const handleNextDates = () => {
    if (dateStartIndex < dates.length - 5) {
      setDateStartIndex(dateStartIndex + 1)
    }
  }

  const handlePrevTimes = () => {
    if (timeStartIndex > 0) {
      setTimeStartIndex(timeStartIndex - 1)
    }
  }

  const handleNextTimes = () => {
    if (timeStartIndex < timeSlots.length - 5) {
      setTimeStartIndex(timeStartIndex + 1)
    }
  }

  const handleBuyTicket = () => {
    if (selectedTime) {
      const selectedDateInfo = dates[selectedDate]
      // Navigate to checkout page with movie, date, and time information
      router.push(`/checkout?movie=Interstellar Reunion&movieId=17&date=${selectedDateInfo.fullDate}&time=${selectedTime}&price=13.99`)
    } else {
      alert('Please select a time slot first!')
    }
  }
  return (
    <main className="min-h-screen bg-black relative">
      <ThreeBackground />
      {/* Hero Banner Section */}
      <section className="relative h-[600px] lg:h-[700px] overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1920&q=80)'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/30 z-10"></div>

        <div className="container mx-auto px-8 lg:px-16 xl:px-24 h-full relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full items-center">
            {/* Movie Poster */}
            <div className="lg:col-span-3 flex justify-center lg:justify-start">
              <div className="w-64 lg:w-72 rounded-lg overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300 relative aspect-[2/3]">
                <Image 
                  src="https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg"
                  alt="Interstellar"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Movie Details */}
            <div className="lg:col-span-9 text-white space-y-6">
              <div className="text-sm text-gray-400 uppercase tracking-wider">2017</div>
              
              <h1 className="text-5xl lg:text-7xl font-black leading-tight">
                Interstellar reunion
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm">
                <span className="text-gray-300">Science fiction</span>
                <span className="text-gray-600">•</span>
                <span className="text-gray-300">Drama</span>
                <span className="text-gray-600">•</span>
                <span className="text-gray-300">Action</span>
              </div>

              <p className="text-gray-300 text-lg leading-relaxed max-w-3xl">
                Interstellar reunion is a 2017 British-American second epic science fiction film directed, 
                co-written and co-produced by Christopher Nolan. The film stars Matthew McConaughey, Anne 
                Hathaway, Jessica Chastain, Bill Irwin, Casey Affleck, Ellen Burstyn, John Lithgow, and Michael Caine.
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-300">164 min</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                  </svg>
                  <span className="text-gray-300">Subtitles</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500">★</span>
                  <span className="text-white font-semibold">IMDb: 9.1/10</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-base transition shadow-lg flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  Watch trailer
                </button>
                <Link href="/movie/17" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-base transition border border-white/20">
                  ••• Read more
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Date and Time Selector */}
      <section className="bg-[#1a1a1a] py-4 border-t border-gray-900">
        <div className="container mx-auto px-8 lg:px-16 xl:px-24">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Choose Date */}
            <div className="flex-1 w-full">
              <h3 className="text-xs text-gray-500 uppercase tracking-widest mb-3 font-medium">Choose Date:</h3>
              <div className="flex items-center gap-2">
                <button 
                  onClick={handlePrevDates}
                  disabled={dateStartIndex === 0}
                  className="text-red-600 hover:text-red-500 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <div className="flex gap-2">
                  {visibleDates.map((dateInfo, index) => {
                    const actualIndex = dateStartIndex + index
                    return (
                      <button
                        key={dateInfo.fullDate}
                        onClick={() => setSelectedDate(actualIndex)}
                        className={`flex flex-col items-center justify-center w-16 h-12 rounded transition-all duration-300 relative ${
                          selectedDate === actualIndex
                            ? 'bg-transparent text-white'
                            : 'bg-transparent text-gray-500 hover:text-gray-300'
                        }`}
                      >
                        <span className="text-[10px] font-medium uppercase">{dateInfo.day}</span>
                        <span className="text-xs font-normal">{dateInfo.day} {dateInfo.date}</span>
                        {selectedDate === actualIndex && (
                          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-red-600 animate-slideIn"></span>
                        )}
                      </button>
                    )
                  })}
                </div>
                <button 
                  onClick={handleNextDates}
                  disabled={dateStartIndex >= dates.length - 5}
                  className="text-red-600 hover:text-red-500 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Available Times */}
            <div className="flex-1 w-full">
              <h3 className="text-xs text-gray-500 uppercase tracking-widest mb-3 font-medium">Available Times:</h3>
              <div className="flex items-center gap-2">
                <button 
                  onClick={handlePrevTimes}
                  disabled={timeStartIndex === 0}
                  className="text-red-600 hover:text-red-500 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <div className="flex gap-2">
                  {visibleTimes.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`w-16 h-12 rounded font-medium text-sm transition-all duration-300 relative ${
                        selectedTime === time
                          ? 'bg-transparent text-white'
                          : 'bg-transparent text-gray-400 hover:text-gray-200'
                      }`}
                    >
                      {time}
                      {selectedTime === time && (
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-red-600 animate-slideIn"></span>
                      )}
                    </button>
                  ))}
                </div>
                <button 
                  onClick={handleNextTimes}
                  disabled={timeStartIndex >= timeSlots.length - 5}
                  className="text-red-600 hover:text-red-500 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Buy Ticket Button */}
            <div className="flex items-end">
              <button 
                onClick={handleBuyTicket}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold text-sm transition-all shadow-lg whitespace-nowrap"
              >
                Buy ticket
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Movies Grid Section */}
      <section className="py-8 bg-[#0a0a0a]">
        <div className="container mx-auto px-8 lg:px-16 xl:px-24">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-8 mb-8 pb-6 relative">
            {/* White border line */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white"></div>
            
            {/* Animated red line */}
            <div 
              className={`absolute bottom-0 h-0.5 bg-red-600 transition-all duration-700 ease-in-out ${
                selectedFilter === 'all' ? 'left-0 w-[85px]' :
                selectedFilter === 'date' ? 'left-[117px] w-[60px]' :
                selectedFilter === 'category' ? 'left-[209px] w-[85px]' :
                'left-[326px] w-[95px]'
              }`}
            ></div>
            
            <button 
              onClick={() => setSelectedFilter('all')}
              className={`font-normal text-sm transition-all duration-500 relative pb-2 flex items-center gap-2 ${
                selectedFilter === 'all' ? 'text-white' : 'text-gray-500 hover:text-white'
              }`}
            >
              All formats
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <button 
              onClick={() => setSelectedFilter('date')}
              className={`font-normal text-sm transition-all duration-500 relative pb-2 flex items-center gap-2 ${
                selectedFilter === 'date' ? 'text-white' : 'text-gray-500 hover:text-white'
              }`}
            >
              By Date
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <button 
              onClick={() => setSelectedFilter('category')}
              className={`font-normal text-sm transition-all duration-500 relative pb-2 flex items-center gap-2 ${
                selectedFilter === 'category' ? 'text-white' : 'text-gray-500 hover:text-white'
              }`}
            >
              By category
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <button 
              onClick={() => setSelectedFilter('coming')}
              className={`font-normal text-sm transition-all duration-500 relative pb-2 ${
                selectedFilter === 'coming' ? 'text-white' : 'text-gray-500 hover:text-white'
              }`}
            >
              Coming soon
            </button>
            
            <div className="ml-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-b border-gray-800 px-4 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-red-600 w-64 transition-colors"
                />
                <button className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Movies Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
            {[
              { title: 'THE MUMMY', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/zxkY8byBnCsXodEYpK8tmwEGXBI.jpg', category: 'action', status: 'now' },
              { title: 'WONDER WOMAN', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/gfJGlDaHuWimErCr5Ql0I8x9QSy.jpg', category: 'action', status: 'now' },
              { title: 'ALIEN: COVENANT', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/zecMELPbU5YMQpC81Z8ImaaXuf9.jpg', category: 'horror', status: 'now' },
              { title: 'BAYWATCH', times: ['14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/6HE4xd8zloDqmjMZuhUCCw2UcY1.jpg', category: 'comedy', status: 'now' },
              { title: 'GUARDIANS OF THE GALAXY VOL. 2', times: ['11:30', '14:45', '16:05', '18:40', '21:00'], poster: 'https://image.tmdb.org/t/p/w500/y4MBh0EjBlMuOzv9axM4qJlmhzz.jpg', category: 'action', status: 'now' },
              { title: 'TRANSFORMERS 5', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/s5HQf2Gb3lIO2cRcFwNL9sn1o1o.jpg', category: 'action', status: 'now' },
              { title: 'PLANET OF THE APES', times: ['11:30', '14:45', '16:05', '18:40', '21:00'], poster: 'https://image.tmdb.org/t/p/w500/kScdQEwS9jPEdnO23XjGAtaoRcT.jpg', category: 'drama', status: 'now' },
              { title: 'DARK TOWER', times: ['14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/i9GUSgddIqrroubiLsvvMRYyRy0.jpg', category: 'fantasy', status: 'now' },
              { title: 'SPIDER-MAN: HOMECOMING', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/c24sv2weTHPsmDa7jEMN0m2P3RT.jpg', category: 'action', status: 'now' },
              { title: 'THOR: RAGNAROK', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg', category: 'action', status: 'coming' },
              { title: 'JUSTICE LEAGUE', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/eifGNCSDuxJeS1loAXil5bIGgvC.jpg', category: 'action', status: 'coming' },
              { title: 'STAR WARS: THE LAST JEDI', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/kOVEVeg59E0wsnXmF9nrh6OmWII.jpg', category: 'scifi', status: 'coming' },
              { title: 'BLADE RUNNER 2049', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg', category: 'scifi', status: 'now' },
              { title: 'IT', times: ['14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/9E2y5Q7WlCVNEhP5GiVTjhEhx1o.jpg', category: 'horror', status: 'now' },
              { title: 'DUNKIRK', times: ['11:30', '14:45', '16:05', '18:40', '21:00'], poster: 'https://image.tmdb.org/t/p/w500/f7DImXDebOs148U4uPjI61iDvaK.jpg', category: 'drama', status: 'now' },
              { title: 'BABY DRIVER', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'], poster: 'https://image.tmdb.org/t/p/w500/rmnQ9jKW72bHu8uKlMjPIb2VLMI.jpg', category: 'action', status: 'now' },
            ]
            .filter(movie => {
              // Filter by search query
              const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase())
              
              // Filter by status (coming soon or all)
              const matchesStatus = selectedFilter === 'coming' ? movie.status === 'coming' : true
              
              return matchesSearch && matchesStatus
            })
            .slice(0, visibleMovies).map((movie, index) => (
              <Link href={`/movie/${index + 1}`} key={index} className="group cursor-pointer block">
                <div className="relative aspect-[2/3] bg-[#1a1a1a] rounded overflow-hidden mb-3">
                  <Image 
                    src={movie.poster} 
                    alt={movie.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-white font-bold text-xs mb-2 uppercase tracking-wide">{movie.title}</h3>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {movie.times.map((time, timeIndex) => (
                    <span
                      key={timeIndex}
                      className="text-[11px] text-gray-500 hover:text-red-500 transition-colors cursor-pointer"
                    >
                      {time}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
          
          {/* Show More/Less Section */}
          {visibleMovies < 16 ? (
            <div className="mt-12 flex items-center justify-between">
              <div className="flex-1 h-px bg-gray-800"></div>
              <button 
                onClick={() => setVisibleMovies(visibleMovies + 4)}
                className="ml-8 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold text-sm transition-all shadow-lg whitespace-nowrap"
              >
                Show more
              </button>
            </div>
          ) : (
            <div className="mt-12 flex items-center justify-between">
              <div className="flex-1 h-px bg-gray-800"></div>
              <button 
                onClick={() => setVisibleMovies(8)}
                className="ml-8 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold text-sm transition-all shadow-lg whitespace-nowrap"
              >
                Show less
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
