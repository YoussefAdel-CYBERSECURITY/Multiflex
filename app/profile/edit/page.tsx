'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import ThreeBackground from '@/app/components/ThreeBackground'
import { useUser } from '@/app/contexts/UserContext'
import { useRouter } from 'next/navigation'

export default function EditProfilePage() {
  const { user, updateUser } = useUser()
  const router = useRouter()
  const [originalData, setOriginalData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    dateOfBirth: user.dateOfBirth,
    favoriteGenre: user.favoriteGenre
  })

  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    dateOfBirth: user.dateOfBirth,
    favoriteGenre: user.favoriteGenre
  })

  // Update form when user data changes
  useEffect(() => {
    const userData = {
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      dateOfBirth: user.dateOfBirth,
      favoriteGenre: user.favoriteGenre
    }
    setOriginalData(userData)
    setFormData(userData)
  }, [user])

  const [notification, setNotification] = useState<{type: 'success' | 'error' | null, message: string}>({
    type: null,
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Check if any data was changed
    const hasChanges = Object.keys(formData).some(
      key => formData[key as keyof typeof formData] !== originalData[key as keyof typeof originalData]
    )

    if (!hasChanges) {
      setNotification({
        type: 'error',
        message: 'No changes detected. Please modify your information before saving.'
      })
      setTimeout(() => setNotification({ type: null, message: '' }), 5000)
      return
    }

    // Update user data in context
    updateUser(formData)
    
    // Update original data to reflect saved changes
    setOriginalData(formData)

    // Show success message
    setNotification({
      type: 'success',
      message: 'Profile updated successfully! Your changes have been saved.'
    })
    
    // Redirect to profile page after 1.5 seconds
    setTimeout(() => {
      router.push('/profile')
    }, 1500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <main className="min-h-screen bg-black relative">
      <ThreeBackground />
      
      <div className="container mx-auto px-8 lg:px-16 xl:px-24 py-12 relative z-20">

        {/* Notification */}
        {notification.type && (
          <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
            notification.type === 'success' 
              ? 'bg-green-900/50 border border-green-600 text-green-300' 
              : 'bg-red-900/50 border border-red-600 text-red-300'
          }`}>
            {notification.type === 'success' ? (
              <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
            <span className="font-semibold">{notification.message}</span>
            <button 
              onClick={() => setNotification({ type: null, message: '' })}
              className="ml-auto text-current hover:opacity-70 transition-opacity"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black text-white mb-2">Edit Profile</h1>
          <p className="text-gray-400">Update your personal information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Picture Section */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <h2 className="text-white font-bold text-lg mb-6">Profile Picture</h2>
              
              <div className="flex flex-col items-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center border-4 border-red-600 text-6xl mb-6">
                  👤
                </div>
                
                <button className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors mb-2">
                  Change Photo
                </button>
                <button className="text-red-600 hover:text-red-500 text-sm transition-colors">
                  Remove Photo
                </button>
              </div>

              <div className="mt-8 p-4 bg-gray-800 rounded-lg">
                <h3 className="text-white font-semibold mb-2">Membership Status</h3>
                <p className="text-red-600 font-bold text-lg">{user.membershipType}</p>
                <p className="text-gray-400 text-sm mt-2">Member since {user.memberSince}</p>
                <div className="mt-4">
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>Reward Points</span>
                    <span className="text-red-600 font-bold">{user.points.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-red-600 h-2 rounded-full" style={{ width: `${(user.points % 3000) / 30}%` }}></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{3000 - (user.points % 3000)} points to next reward</p>
                </div>
              </div>
            </div>
          </div>

          {/* Edit Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-gray-900 rounded-lg p-8 border border-gray-800">
              <h2 className="text-white font-bold text-lg mb-6">Personal Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="md:col-span-2">
                  <label className="block text-gray-400 text-sm font-semibold mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-gray-400 text-sm font-semibold mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-gray-400 text-sm font-semibold mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600"
                    required
                  />
                </div>

                {/* Date of Birth */}
                <div>
                  <label className="block text-gray-400 text-sm font-semibold mb-2">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600"
                    required
                  />
                </div>

                {/* Favorite Genre */}
                <div>
                  <label className="block text-gray-400 text-sm font-semibold mb-2">
                    Favorite Genre
                  </label>
                  <select
                    name="favoriteGenre"
                    value={formData.favoriteGenre}
                    onChange={handleChange}
                    className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600"
                  >
                    <option value="Action">Action</option>
                    <option value="Sci-Fi">Sci-Fi</option>
                    <option value="Horror">Horror</option>
                    <option value="Comedy">Comedy</option>
                    <option value="Drama">Drama</option>
                    <option value="Animation">Animation</option>
                  </select>
                </div>

                {/* Address */}
                <div className="md:col-span-2">
                  <label className="block text-gray-400 text-sm font-semibold mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600"
                    required
                  />
                </div>
              </div>

              {/* Password Section */}
              <div className="mt-8 pt-8 border-t border-gray-800">
                <h3 className="text-white font-bold text-lg mb-6">Change Password</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-gray-400 text-sm font-semibold mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="Enter current password"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm font-semibold mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="Enter new password"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm font-semibold mb-2">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <button
                  type="submit"
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold transition-colors"
                >
                  Save Changes
                </button>
                <Link
                  href="/profile"
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-bold transition-colors text-center"
                >
                  Cancel
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}
