import './globals.css'
import { ReactNode } from 'react'
import Navbar from './components/navbar' 

export const metadata = {
  title: 'Simple Next.js Website',
  description: 'Basic Next.js 15 website with Tailwind CSS',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
