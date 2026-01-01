import React from 'react'
import Image from 'next/image'
const page = () => {
  return (
    <div>

 Home() 
    <main className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 flex items-center justify-center px-4">
      
      <div className="text-center text-white">
        
        {/* Profile Image */}
        <div className="flex justify-center mb-6">
          <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-white shadow-lg">
           <div></div> <img src="/alishba.jpg" alt="alishba Image" className="w-medium h-medium object-cover" />
          </div>
        </div>

        {/* Alishba*/}
        <h1 className="text-3xl font-bold">
          Alishba Fatima
        </h1>

        {/* Short Line */}
        <p className="mt-2 text-lg opacity-90">
          Welcome to my Next.js Project
        </p>

      </div>
    </main>
  ;
</div>
  )
}

export default page