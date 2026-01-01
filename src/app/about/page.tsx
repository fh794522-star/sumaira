import React from 'react'

const page = () => {
  return (
    <div> About() 
    <main className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 flex items-center justify-center px-6">
      
      <div className="max-w-2xl text-center text-white">
        
        <h1 className="text-4xl font-bold mb-4">
          About Me
        </h1>

        <p className="text-lg leading-relaxed opacity-90">
          Mera naam <span className="font-semibold">Alishba Fatima</span> hai.
          Main Next.js aur Tailwind CSS seekh rahi hoon aur
          frontend development mein interest rakhti hoon.
          Yeh project meri practice aur learning ka hissa hai.
        </p>

        <p className="mt-4 text-lg leading-relaxed opacity-90">
          Mera focus clean UI, responsive design aur modern
          web technologies par hai. InshaAllah main apni skills
          ko aur behtar banaungi.
        </p>

      </div>
    </main>
  ;
</div>
  )
}

export default page