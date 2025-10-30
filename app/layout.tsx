import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import ConditionalNavbar from './components/ConditionalNavbar'
import ConditionalFooter from './components/ConditionalFooter'
import PageTransition from './components/PageTransition'
import { UserProvider } from './contexts/UserContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CINEMAX - Stream The Best Movies',
  description: 'Watch unlimited movies and TV shows. Anytime, anywhere.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <UserProvider>
          <ConditionalNavbar />
          <PageTransition>
            {children}
          </PageTransition>
          <ConditionalFooter />
        </UserProvider>
      </body>
    </html>
  )
}
