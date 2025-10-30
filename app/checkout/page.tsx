'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import ThreeBackground from '@/app/components/ThreeBackground'

export default function CheckoutPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  // Get booking details from URL parameters
  const movieName = searchParams.get('movie') || 'Movie'
  const showDate = searchParams.get('date') || new Date().toISOString().split('T')[0]
  const showTime = searchParams.get('time') || '19:30'
  const ticketPrice = parseFloat(searchParams.get('price') || '12.99')
  
  const [numberOfTickets, setNumberOfTickets] = useState(1)
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  })

  const [loading, setLoading] = useState(false)
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    // Auto-format expiry date as MM/YY
    if (name === 'expiryDate') {
      let formattedValue = value.replace(/\D/g, '') // Remove non-digits
      if (formattedValue.length >= 2) {
        formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2, 4)
      }
      setFormData({
        ...formData,
        [name]: formattedValue,
      })
      return
    }
    
    // Only allow numbers for CVV
    if (name === 'cvv') {
      const numericValue = value.replace(/\D/g, '').slice(0, 3)
      setFormData({
        ...formData,
        [name]: numericValue,
      })
      return
    }
    
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setLoading(false)
    setPaymentSuccess(true)
  }

  const subtotal = ticketPrice * numberOfTickets
  const serviceFee = 2.50 * numberOfTickets
  const tax = subtotal * 0.08
  const total = subtotal + serviceFee + tax

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  }

  // Show success message if payment is successful
  if (paymentSuccess) {
    return (
      <main className="min-h-screen bg-black relative flex items-center justify-center">
        <ThreeBackground />
        
        <div className="container mx-auto px-8 py-12 relative z-20">
          <div className="max-w-2xl mx-auto bg-gray-900 rounded-lg p-8 border border-gray-800 shadow-2xl text-center">
            {/* Success Icon */}
            <div className="w-20 h-20 bg-green-900/50 border-4 border-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h1 className="text-4xl font-bold text-white mb-4">Payment Successful!</h1>
            <p className="text-gray-400 text-lg mb-8">Your tickets have been confirmed</p>

            {/* Booking Details */}
            <div className="bg-gray-800 rounded-lg p-6 mb-8 text-left">
              <h2 className="text-xl font-bold text-white mb-4">Booking Details</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Movie:</span>
                  <span className="text-white font-semibold">{movieName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Date:</span>
                  <span className="text-white font-semibold">{formatDate(showDate)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Time:</span>
                  <span className="text-white font-semibold">{showTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Tickets:</span>
                  <span className="text-white font-semibold">{numberOfTickets} {numberOfTickets === 1 ? 'Ticket' : 'Tickets'}</span>
                </div>
                <div className="border-t border-gray-700 pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400 text-lg">Total Paid:</span>
                    <span className="text-green-500 font-bold text-2xl">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-center">
              <Link
                href="/home"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold transition"
              >
                Back to Home
              </Link>
              <button
                onClick={() => window.print()}
                className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-bold transition"
              >
                Print Ticket
              </button>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-black relative">
      <ThreeBackground />
      
      <div className="container mx-auto px-8 lg:px-16 xl:px-24 pt-4 pb-12 relative z-20">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/home" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
        </div>

        <h1 className="text-4xl font-bold text-white mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact Information */}
              <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-400 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-gray-400 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-semibold text-gray-400 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-400 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
                <h2 className="text-2xl font-bold text-white mb-6">Payment Information</h2>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="cardNumber" className="block text-sm font-semibold text-gray-400 mb-2">
                      Card Number
                    </label>
                    <input
                      type="text"
                      id="cardNumber"
                      name="cardNumber"
                      required
                      value={formData.cardNumber}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                    />
                  </div>
                  <div>
                    <label htmlFor="cardName" className="block text-sm font-semibold text-gray-400 mb-2">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      id="cardName"
                      name="cardName"
                      required
                      value={formData.cardName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="expiryDate" className="block text-sm font-semibold text-gray-400 mb-2">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        id="expiryDate"
                        name="expiryDate"
                        required
                        value={formData.expiryDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                        placeholder="MM/YY"
                        maxLength={5}
                        pattern="(0[1-9]|1[0-2])\/[0-9]{2}"
                      />
                    </div>
                    <div>
                      <label htmlFor="cvv" className="block text-sm font-semibold text-gray-400 mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        id="cvv"
                        name="cvv"
                        required
                        value={formData.cvv}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                        placeholder="123"
                        maxLength={3}
                        pattern="[0-9]{3}"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg font-bold text-lg transition disabled:bg-gray-600 disabled:cursor-not-allowed"
              >
                {loading ? 'Processing Payment...' : `Pay $${total.toFixed(2)}`}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1 h-fit">
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800 sticky top-24">
              <h2 className="text-2xl font-bold text-white mb-6">Booking Summary</h2>

              {/* Movie Details */}
              <div className="mb-6 pb-6 border-b border-gray-800">
                <h3 className="font-bold text-white text-lg mb-2">{movieName}</h3>
                <div className="space-y-2 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{formatDate(showDate)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{showTime}</span>
                  </div>
                </div>
              </div>

              {/* Number of Tickets */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-400 mb-2">
                  Number of Tickets
                </label>
                <select
                  value={numberOfTickets}
                  onChange={(e) => setNumberOfTickets(parseInt(e.target.value))}
                  className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent transition"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Ticket' : 'Tickets'}</option>
                  ))}
                </select>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-400">
                  <span>Ticket Price (×{numberOfTickets})</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Service Fee</span>
                  <span className="font-semibold">${serviceFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Tax (8%)</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-800 pt-3">
                  <div className="flex justify-between text-xl font-bold">
                    <span className="text-white">Total</span>
                    <span className="text-red-600">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Security */}
              <div className="flex items-center justify-center text-sm text-gray-400 bg-gray-800 p-3 rounded-lg">
                <svg className="w-5 h-5 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Secure SSL Encrypted Payment
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
