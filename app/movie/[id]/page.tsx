'use client'

import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import ThreeBackground from '@/app/components/ThreeBackground'

export default function MovieDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [selectedTime, setSelectedTime] = useState('')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [showTrailer, setShowTrailer] = useState(false)
  const [isInWatchlist, setIsInWatchlist] = useState(false)
  const [showMessage, setShowMessage] = useState(false)
  const [message, setMessage] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)

  // Movie data
  const movies = [
    { id: 1, title: 'THE MUMMY', year: 2017, duration: '110 min', rating: '7.1/10', genre: 'Action, Adventure, Fantasy', poster: 'https://image.tmdb.org/t/p/w500/zxkY8byBnCsXodEYpK8tmwEGXBI.jpg', backdrop: 'https://image.tmdb.org/t/p/original/6tbKWIL04RayJ23PQGXNFjswkIB.jpg', description: 'An ancient Egyptian princess is awakened from her crypt beneath the desert, bringing with her malevolence grown over millennia, and terrors that defy human comprehension.', cast: 'Tom Cruise, Sofia Boutella, Annabelle Wallis', director: 'Alex Kurtzman', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 2, title: 'WONDER WOMAN', year: 2017, duration: '141 min', rating: '7.4/10', genre: 'Action, Adventure, Fantasy', poster: 'https://image.tmdb.org/t/p/w500/gfJGlDaHuWimErCr5Ql0I8x9QSy.jpg', backdrop: 'https://image.tmdb.org/t/p/original/6iUNJZTGzZ3nNPf8Jf5AKKqN1Ig.jpg', description: 'When a pilot crashes and tells of conflict in the outside world, Diana, an Amazonian warrior in training, leaves home to fight a war, discovering her full powers and true destiny.', cast: 'Gal Gadot, Chris Pine, Robin Wright', director: 'Patty Jenkins', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 3, title: 'ALIEN: COVENANT', year: 2017, duration: '122 min', rating: '6.4/10', genre: 'Horror, Science Fiction, Thriller', poster: 'https://image.tmdb.org/t/p/w500/zecMELPbU5YMQpC81Z8ImaaXuf9.jpg', backdrop: 'https://image.tmdb.org/t/p/original/zszRKfzjM5jltiq8rk6rasKVpUv.jpg', description: 'The crew of a colony ship, bound for a remote planet, discover an uncharted paradise with a threat beyond their imagination, and must attempt a harrowing escape.', cast: 'Michael Fassbender, Katherine Waterston, Billy Crudup', director: 'Ridley Scott', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 4, title: 'BAYWATCH', year: 2017, duration: '116 min', rating: '5.5/10', genre: 'Action, Comedy, Crime', poster: 'https://image.tmdb.org/t/p/w500/6HE4xd8zloDqmjMZuhUCCw2UcY1.jpg', backdrop: 'https://image.tmdb.org/t/p/original/3KyZMvRKgJH2ROwbGev5MZGXXsI.jpg', description: 'Devoted lifeguard Mitch Buchannon butts heads with a brash new recruit. Together, they uncover a local criminal plot that threatens the future of the Bay.', cast: 'Dwayne Johnson, Zac Efron, Alexandra Daddario', director: 'Seth Gordon', times: ['14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 5, title: 'PIRATES OF THE CARIBBEAN', year: 2017, duration: '129 min', rating: '6.5/10', genre: 'Action, Adventure, Fantasy', poster: 'https://image.tmdb.org/t/p/w500/xbpSDU3p7j8CzjQOQSMdMkir4rE.jpg', backdrop: 'https://image.tmdb.org/t/p/original/zAYRe2bJxpWTVrwwmBpl1hYuKQ.jpg', description: 'Captain Jack Sparrow searches for the trident of Poseidon while being pursued by an undead sea captain and his crew.', cast: 'Johnny Depp, Javier Bardem, Geoffrey Rush', director: 'Joachim Rønning', times: ['11:30', '14:45', '16:05', '18:40', '21:00'] },
    { id: 6, title: 'TRANSFORMERS 5', year: 2017, duration: '154 min', rating: '5.2/10', genre: 'Action, Science Fiction, Thriller', poster: 'https://image.tmdb.org/t/p/w500/s5HQf2Gb3lIO2cRcFwNL9sn1o1o.jpg', backdrop: 'https://image.tmdb.org/t/p/original/6ysHGnANC3OXvmYRpQkQYJHRJsO.jpg', description: 'Autobots and Decepticons are at war, with humans on the sidelines. Optimus Prime is gone. The key to saving our future lies buried in the secrets of the past.', cast: 'Mark Wahlberg, Anthony Hopkins, Josh Duhamel', director: 'Michael Bay', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 7, title: 'PLANET OF THE APES', year: 2017, duration: '140 min', rating: '7.4/10', genre: 'Drama, Science Fiction, War', poster: 'https://image.tmdb.org/t/p/w500/kScdQEwS9jPEdnO23XjGAtaoRcT.jpg', backdrop: 'https://image.tmdb.org/t/p/original/2wMiUZ6AJcGY3V2WPJQc0LTZUeL.jpg', description: 'Caesar and his apes are forced into a deadly conflict with an army of humans led by a ruthless colonel. After the apes suffer unimaginable losses, Caesar wrestles with his darker instincts.', cast: 'Andy Serkis, Woody Harrelson, Steve Zahn', director: 'Matt Reeves', times: ['11:30', '14:45', '16:05', '18:40', '21:00'] },
    { id: 8, title: 'DARK TOWER', year: 2017, duration: '95 min', rating: '5.6/10', genre: 'Fantasy, Action, Science Fiction', poster: 'https://image.tmdb.org/t/p/w500/i9GUSgddIqrroubiLsvvMRYyRy0.jpg', backdrop: 'https://image.tmdb.org/t/p/original/jW6hNb8WzAK8ydPyoOS6evlXY3G.jpg', description: 'A boy haunted by visions of a dark tower from a parallel reality teams up with the tower\'s disillusioned guardian to stop an evil warlock known as the Man in Black.', cast: 'Idris Elba, Matthew McConaughey, Tom Taylor', director: 'Nikolaj Arcel', times: ['14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 9, title: 'SPIDER-MAN: HOMECOMING', year: 2017, duration: '133 min', rating: '7.4/10', genre: 'Action, Adventure, Science Fiction', poster: 'https://image.tmdb.org/t/p/w500/c24sv2weTHPsmDa7jEMN0m2P3RT.jpg', backdrop: 'https://image.tmdb.org/t/p/original/vc8bCGjdVp0UbMNLzHnHSLRbBWQ.jpg', description: 'Peter Parker balances his life as an ordinary high school student in Queens with his superhero alter-ego Spider-Man, and finds himself on the trail of a new menace prowling the skies of New York City.', cast: 'Tom Holland, Michael Keaton, Robert Downey Jr.', director: 'Jon Watts', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 10, title: 'THOR: RAGNAROK', year: 2017, duration: '130 min', rating: '7.6/10', genre: 'Action, Adventure, Comedy', poster: 'https://image.tmdb.org/t/p/w500/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg', backdrop: 'https://image.tmdb.org/t/p/original/kaIfm5ryEOwYg8mLbq8HkPuM1Fo.jpg', description: 'Thor is imprisoned on the other side of the universe and finds himself in a race against time to get back to Asgard to stop Ragnarok, the destruction of his homeworld.', cast: 'Chris Hemsworth, Tom Hiddleston, Cate Blanchett', director: 'Taika Waititi', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 11, title: 'JUSTICE LEAGUE', year: 2017, duration: '120 min', rating: '6.1/10', genre: 'Action, Adventure, Fantasy', poster: 'https://image.tmdb.org/t/p/w500/eifGNCSDuxJeS1loAXil5bIGgvC.jpg', backdrop: 'https://image.tmdb.org/t/p/original/o5T8rZxoWSBMYwjsUFUqTt6uMQB.jpg', description: 'Fueled by his restored faith in humanity and inspired by Superman\'s selfless act, Bruce Wayne enlists the help of his newfound ally, Diana Prince, to face an even greater enemy.', cast: 'Ben Affleck, Gal Gadot, Jason Momoa', director: 'Zack Snyder', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 12, title: 'STAR WARS: THE LAST JEDI', year: 2017, duration: '152 min', rating: '7.0/10', genre: 'Action, Adventure, Science Fiction', poster: 'https://image.tmdb.org/t/p/w500/kOVEVeg59E0wsnXmF9nrh6OmWII.jpg', backdrop: 'https://image.tmdb.org/t/p/original/5Iw7zQTHVRBOYpA0V6z0yypOPZh.jpg', description: 'Rey develops her newly discovered abilities with the guidance of Luke Skywalker, who is unsettled by the strength of her powers. Meanwhile, the Resistance prepares to do battle with the First Order.', cast: 'Daisy Ridley, Mark Hamill, Adam Driver', director: 'Rian Johnson', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 13, title: 'BLADE RUNNER 2049', year: 2017, duration: '164 min', rating: '7.6/10', genre: 'Science Fiction, Drama', poster: 'https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg', backdrop: 'https://image.tmdb.org/t/p/original/ilRyazdMJwN05exqhwK4tMKBYZs.jpg', description: 'Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what\'s left of society into chaos.', cast: 'Ryan Gosling, Harrison Ford, Ana de Armas', director: 'Denis Villeneuve', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 14, title: 'IT', year: 2017, duration: '135 min', rating: '7.3/10', genre: 'Horror, Thriller', poster: 'https://image.tmdb.org/t/p/w500/9E2y5Q7WlCVNEhP5GiVTjhEhx1o.jpg', backdrop: 'https://image.tmdb.org/t/p/original/tcheoA2nPATCm2vvXw2hVQoaEFD.jpg', description: 'In a small town in Maine, seven children known as The Losers Club come face to face with life problems, bullies and a monster that takes the shape of a clown called Pennywise.', cast: 'Bill Skarsgård, Jaeden Martell, Finn Wolfhard', director: 'Andy Muschietti', times: ['14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 15, title: 'DUNKIRK', year: 2017, duration: '106 min', rating: '7.8/10', genre: 'War, Action, Drama', poster: 'https://image.tmdb.org/t/p/w500/f7DImXDebOs148U4uPjI61iDvaK.jpg', backdrop: 'https://image.tmdb.org/t/p/original/fudEG1VUWuOqleXv6NwCExK0VLy.jpg', description: 'The story of the miraculous evacuation of Allied soldiers from Belgium, Britain, Canada and France, who were cut off and surrounded by the German army from the beaches and harbour of Dunkirk.', cast: 'Fionn Whitehead, Tom Hardy, Mark Rylance', director: 'Christopher Nolan', times: ['11:30', '14:45', '16:05', '18:40', '21:00'] },
    { id: 16, title: 'BABY DRIVER', year: 2017, duration: '113 min', rating: '7.6/10', genre: 'Action, Crime, Thriller', poster: 'https://image.tmdb.org/t/p/w500/rmnQ9jKW72bHu8uKlMjPIb2VLMI.jpg', backdrop: 'https://image.tmdb.org/t/p/original/goCvLSUFz0p7k8R10Hv4CVh3EQv.jpg', description: 'After being coerced into working for a crime boss, a young getaway driver finds himself taking part in a heist doomed to fail.', cast: 'Ansel Elgort, Kevin Spacey, Lily James', director: 'Edgar Wright', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
    { id: 17, title: 'INTERSTELLAR REUNION', year: 2017, duration: '164 min', rating: '9.1/10', genre: 'Science Fiction, Drama, Action', poster: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg', backdrop: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1920&q=80', description: 'Interstellar reunion is a 2017 British-American second epic science fiction film directed, co-written and co-produced by Christopher Nolan. The film stars Matthew McConaughey, Anne Hathaway, Jessica Chastain, Bill Irwin, Casey Affleck, Ellen Burstyn, John Lithgow, and Michael Caine. Set in a dystopian future where humanity is struggling to survive, the film follows a group of astronauts who travel through a wormhole near Saturn in search of a new home for mankind.', cast: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain, Bill Irwin, Casey Affleck, Ellen Burstyn, John Lithgow, Michael Caine', director: 'Christopher Nolan', times: ['11:30', '14:45', '16:05', '18:40', '21:00', '23:15'] },
  ]

  const movie = movies.find(m => m.id === Number(params.id))

  if (!movie) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Movie not found</div>
  }

  const handleBuyTicket = () => {
    if (selectedTime) {
      // Navigate to checkout with movie details
      const price = 12.99 // Default ticket price
      router.push(`/checkout?movie=${encodeURIComponent(movie.title)}&movieId=${movie.id}&date=${selectedDate}&time=${selectedTime}&price=${price}`)
    } else {
      alert('Please select a showtime first!')
    }
  }

  const handleWatchlist = () => {
    setIsInWatchlist(!isInWatchlist)
    if (!isInWatchlist) {
      setMessage(`✓ ${movie.title} added to your watchlist!`)
    } else {
      setMessage(`${movie.title} removed from your watchlist.`)
    }
    setShowMessage(true)
    
    // Hide message after 3 seconds
    setTimeout(() => {
      setShowMessage(false)
    }, 3000)
  }

  return (
    <main className="min-h-screen bg-black relative">
      <ThreeBackground />
      {/* Movie Details */}
      <section className="relative min-h-screen bg-black">
        
        {/* Back Button */}
        <div className="container mx-auto px-8 lg:px-16 xl:px-24 relative z-20">
          <div className="pt-8 pb-4">
            <Link href="/home" className="flex items-center gap-2 text-white hover:text-red-600 transition-colors group">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="text-lg font-semibold">Back to Home</span>
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="relative z-20 py-12">
        <div className="container mx-auto px-8 lg:px-16 xl:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Poster */}
            <div className="lg:col-span-3">
              <div className="relative w-full aspect-[2/3]">
                <Image 
                  src={movie.poster} 
                  alt={movie.title}
                  fill
                  className="rounded-lg shadow-2xl object-cover"
                  unoptimized
                />
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-9 text-white space-y-6">
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span>{movie.year}</span>
                <span>•</span>
                <span>{movie.duration}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {movie.rating}
                </span>
              </div>

              <h1 className="text-5xl font-black">{movie.title}</h1>

              <div className="flex flex-wrap gap-3">
                {movie.genre.split(', ').map((g, i) => (
                  <span key={i} className="px-4 py-2 bg-gray-800 rounded-full text-sm">{g}</span>
                ))}
              </div>

              <div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {isExpanded ? movie.description : `${movie.description.slice(0, 150)}...`}
                </p>
                {movie.description.length > 150 && (
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="text-red-500 hover:text-red-400 font-semibold mt-2 transition-colors"
                  >
                    {isExpanded ? 'Read Less' : 'Read More'}
                  </button>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex gap-3">
                  <span className="text-gray-500 font-semibold min-w-[100px]">Director:</span>
                  <span className="text-white">{movie.director}</span>
                </div>
                <div className="flex gap-3">
                  <span className="text-gray-500 font-semibold min-w-[100px]">Cast:</span>
                  <span className="text-white">{movie.cast}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-6">
                <button 
                  onClick={() => setShowTrailer(true)}
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg flex items-center gap-2"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                  </svg>
                  Watch Trailer
                </button>
                <button 
                  onClick={handleWatchlist}
                  className={`px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg flex items-center gap-2 ${
                    isInWatchlist 
                      ? 'bg-green-600 hover:bg-green-700 text-white' 
                      : 'bg-gray-800 hover:bg-gray-700 text-white'
                  }`}
                >
                  {isInWatchlist ? (
                    <>
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      In Watchlist
                    </>
                  ) : (
                    <>
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Add to Watchlist
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Date and Showtimes */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-white mb-8">Select Date & Showtime</h2>
            
            {/* Date Selection */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-white mb-4">Choose Date</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                {(() => {
                  const dates = []
                  const today = new Date()
                  for (let i = 0; i < 7; i++) {
                    const date = new Date(today)
                    date.setDate(today.getDate() + i)
                    dates.push({
                      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
                      date: date.getDate(),
                      month: date.toLocaleDateString('en-US', { month: 'short' }),
                      fullDate: date.toISOString().split('T')[0]
                    })
                  }
                  return dates.map((dateObj, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedDate(dateObj.fullDate)}
                      className={`py-4 px-4 rounded-lg font-semibold transition-all flex flex-col items-center ${
                        selectedDate === dateObj.fullDate
                          ? 'bg-red-600 text-white'
                          : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      }`}
                    >
                      <span className="text-xs opacity-70">{dateObj.day}</span>
                      <span className="text-2xl font-bold">{dateObj.date}</span>
                      <span className="text-xs opacity-70">{dateObj.month}</span>
                    </button>
                  ))
                })()}
              </div>
            </div>

            {/* Showtime Selection */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Available Times</h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                {movie.times.map((time, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedTime(time)}
                    className={`py-4 px-6 rounded-lg font-semibold text-lg transition-all ${
                      selectedTime === time
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Buy Ticket Button */}
          <div className="mt-12 flex justify-center">
            <button 
              onClick={handleBuyTicket}
              className="bg-red-600 hover:bg-red-700 text-white px-16 py-5 rounded-full font-bold text-xl transition-all shadow-2xl"
            >
              Buy Ticket
            </button>
          </div>
        </div>
        </div>
      </section>
      
      {/* Trailer Modal */}
      {showTrailer && (
        <div 
          className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4"
          onClick={() => setShowTrailer(false)}
        >
          <div 
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowTrailer(false)}
              className="absolute -top-12 right-0 text-white hover:text-red-600 transition-colors"
            >
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            {/* YouTube Video */}
            <div className="relative pt-[56.25%] bg-black rounded-lg overflow-hidden">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1`}
                title="Movie Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
      
      {/* Toast Notification */}
      {showMessage && (
        <div className="fixed top-20 right-4 z-[110] animate-slide-in">
          <div className="bg-green-600 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 min-w-[300px]">
            <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="font-semibold">{message}</span>
          </div>
        </div>
      )}
    </main>
  )
}
