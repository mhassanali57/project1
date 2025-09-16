'use client'

// rafce
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between">
      <h1 className="text-xl font-bold">My Website</h1>
      <div className="space-x-4">
        <Link href="/" className="text-blue-600 hover:underline">Home</Link>
        <Link href="/about" className="text-blue-600 hover:underline">About</Link>
        <Link href="/contact" className="text-blue-600 hover:underline">Contact</Link>
      </div>
    </nav>
  )
}

export default Navbar
