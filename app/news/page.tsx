'use client'

import ThreeBackground from '@/app/components/ThreeBackground'
import { useState } from 'react'

export default function NewsPage() {
  const [selectedNews, setSelectedNews] = useState<number | null>(null)
  
  const news = [
    {
      id: 1,
      title: 'New IMAX Theater Opening Soon',
      date: 'October 25, 2025',
      category: 'Announcement',
      excerpt: 'Experience movies like never before with our brand new IMAX theater featuring state-of-the-art technology and immersive sound.',
      fullContent: 'We are thrilled to announce the opening of our brand new IMAX theater! This state-of-the-art facility features the latest in projection and sound technology, offering an unparalleled cinematic experience. The IMAX screen is three stories tall and provides crystal-clear images with stunning detail. Combined with our 12-channel surround sound system, you will feel completely immersed in every movie. The theater will officially open on November 1st, 2025, with a special premiere screening of the latest blockbuster. Early bird tickets are now available at a 20% discount. Don\'t miss this opportunity to be among the first to experience movies like never before!',
      image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80'
    },
    {
      id: 2,
      title: 'Special Halloween Movie Marathon',
      date: 'October 28, 2025',
      category: 'Event',
      excerpt: 'Join us for a spine-chilling Halloween movie marathon featuring classic horror films. Get your tickets now for this special event!',
      fullContent: 'Get ready for the scariest night of the year! Our Halloween Movie Marathon features back-to-back screenings of horror classics including The Exorcist, Halloween, A Nightmare on Elm Street, and The Shining. The event starts at 6 PM and runs until midnight. Attendees are encouraged to come in costume - the best costume wins free movie tickets for a year! Special themed snacks and drinks will be available at the concession stand. Tickets are $25 per person and include access to all four films. Book your tickets now as spaces are limited!',
      image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=800&q=80'
    },
    {
      id: 3,
      title: 'Student Discount Program Launched',
      date: 'October 20, 2025',
      category: 'Promotion',
      excerpt: 'Students can now enjoy 25% off on all weekday shows. Just show your valid student ID at the box office.',
      fullContent: 'We are excited to launch our new Student Discount Program! All students with valid student IDs can now enjoy 25% off ticket prices for all weekday shows (Monday through Friday). This discount applies to both standard and VIP tickets. Simply present your student ID at the box office when purchasing tickets. The program is available year-round and can be combined with matinee pricing for even greater savings. We believe in making cinema accessible to everyone, and this is our way of supporting the student community. Spread the word and enjoy more movies for less!',
      image: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=800&q=80'
    },
    {
      id: 4,
      title: 'Upgraded Concession Stand Menu',
      date: 'October 15, 2025',
      category: 'Update',
      excerpt: 'We have expanded our concession menu with gourmet options, craft sodas, and premium snacks for your movie experience.',
      fullContent: 'Your movie experience just got even better! We have completely revamped our concession stand menu to include gourmet popcorn flavors (truffle parmesan, caramel sea salt, and spicy jalapeño), artisan hot dogs, loaded nachos, and premium candy selections. We now offer craft sodas, specialty coffee drinks, and fresh-squeezed lemonade. For health-conscious moviegoers, we have added organic snacks, fruit cups, and vegetarian options. All our ingredients are sourced locally when possible. Come early to explore our new menu before your show!',
      image: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=800&q=80'
    },
    {
      id: 5,
      title: 'VIP Lounge Now Open',
      date: 'October 10, 2025',
      category: 'Announcement',
      excerpt: 'Enjoy exclusive access to our new VIP lounge with complimentary drinks and appetizers before your show.',
      fullContent: 'Experience luxury like never before in our brand new VIP Lounge! Available exclusively to VIP ticket holders, the lounge features comfortable seating, complimentary drinks (including wine, beer, and premium cocktails), and a selection of gourmet appetizers. The lounge opens 90 minutes before each VIP showing and provides a relaxing environment to unwind before your movie. Free Wi-Fi, charging stations, and entertainment are also available. VIP tickets include lounge access and reserved recliner seating in the theater. Upgrade your movie experience today!',
      image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80'
    },
    {
      id: 6,
      title: 'Mobile App Coming December 2025',
      date: 'October 5, 2025',
      category: 'Tech',
      excerpt: 'Book tickets, order food, and earn rewards all from our upcoming mobile app. Pre-register now for exclusive launch benefits.',
      fullContent: 'Get ready for the ultimate cinema experience at your fingertips! Our new mobile app launches in December 2025 and will revolutionize how you enjoy movies. Features include: easy ticket booking with seat selection, pre-order concessions for pickup, exclusive app-only deals, a rewards program where you earn points with every purchase, push notifications for new releases and special events, and digital ticket storage. Pre-register now to receive 500 bonus reward points and early access to the app. Available for both iOS and Android devices. Download coming soon!',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80'
    }
  ]

  return (
    <main className="min-h-screen bg-black relative">
      <ThreeBackground />
      
      <div className="container mx-auto px-8 lg:px-16 xl:px-24 py-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item) => (
            <div key={item.id} className="bg-gray-900 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300">
              <div className="relative h-48 bg-gray-800">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                  {item.category}
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-500 text-sm mb-2">{item.date}</p>
                <h3 className="text-white font-bold text-xl mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.excerpt}</p>
                <button 
                  onClick={() => setSelectedNews(item.id)}
                  className="mt-4 text-red-600 hover:text-red-500 font-semibold text-sm transition-colors"
                >
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* News Detail Modal */}
      {selectedNews && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedNews(null)}
        >
          <div 
            className="bg-gray-900 rounded-lg max-w-3xl w-full relative my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const newsItem = news.find(n => n.id === selectedNews)
              if (!newsItem) return null
              
              return (
                <>
                  {/* Close Button */}
                  <button
                    onClick={() => setSelectedNews(null)}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white z-10"
                  >
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                  
                  {/* Image */}
                  <div className="relative h-64 rounded-t-lg overflow-hidden">
                    <img 
                      src={newsItem.image} 
                      alt={newsItem.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                      {newsItem.category}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-8">
                    <p className="text-gray-500 text-sm mb-2">{newsItem.date}</p>
                    <h2 className="text-white font-bold text-3xl mb-4">{newsItem.title}</h2>
                    <p className="text-gray-300 text-base leading-relaxed">{newsItem.fullContent}</p>
                  </div>
                </>
              )
            })()}
          </div>
        </div>
      )}
    </main>
  )
}
