import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div>
        <Link href="/" className="text-white hover:text-purple-300">Home</Link>
        <Link href="/about" className="text-white hover:text-purple-300 ml-6">About</Link>
        <Link href="/content" className="text-white hover:text-purple-300 ml-6">Content</Link>
    </div>
  )
}

export default Navbar