'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface UserData {
  name: string
  email: string
  phone: string
  address: string
  dateOfBirth: string
  favoriteGenre: string
  memberSince: string
  membershipType: string
  points: number
  avatar: string
}

interface UserContextType {
  user: UserData
  updateUser: (data: Partial<UserData>) => void
}

const defaultUser: UserData = {
  name: 'MR. JOHN DOE',
  email: 'john.doe@multiflexcinema.com',
  phone: '+1 (555) 123-4567',
  address: '123 Cinema Street, Hollywood, CA 90028',
  dateOfBirth: '1990-05-15',
  favoriteGenre: 'Action',
  memberSince: 'January 2020',
  membershipType: 'VIP Member',
  points: 2450,
  avatar: '👤'
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserData>(defaultUser)

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('userData')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        console.error('Error loading user data:', error)
      }
    }
  }, [])

  const updateUser = (data: Partial<UserData>) => {
    const updatedUser = { ...user, ...data }
    setUser(updatedUser)
    localStorage.setItem('userData', JSON.stringify(updatedUser))
  }

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}
