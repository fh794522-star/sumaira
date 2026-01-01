import React from 'react'

const page = () => {
  return (
    <div>content() 
    <main></main> className="min-h-screen bg-gradient-to-br from-pink-600 via-purple-600 to-blue-700 px-6 py-12 text-white"
      
      <div className="max-w-4xl mx-auto">
        
        <h1 className="text-4xl font-bold text-center mb-10">
          My Content
        </h1>

        {/* Content Cards */}
        <div></div> className="grid gap-6 md:grid-cols-2"
          
          <div className="bg-white/15 backdrop-blur rounded-2xl p-6 shadow-lg">
            <h2 className="text-2xl font-semibold mb-2">
              Learning Next.js
            </h2>
            <p className="opacity-90">
              Main Next.js App Router, components aur routing
              seekh rahi hoon. Yeh page meri practice ka hissa hai.
            </p>
          </div>

          <div className="bg-white/15 backdrop-blur rounded-2xl p-6 shadow-lg">
            <h2 className="text-2xl font-semibold mb-2">
              Tailwind CSS
            </h2>
            <p className="opacity-90">
              Tailwind CSS se fast aur responsive UI banana
              mujhe bohat pasand hai.
            </p>
          </div>

          <div className="bg-white/15 backdrop-blur rounded-2xl p-6 shadow-lg">
            <h1 className="text-2xl font-semibold mb-2">
              Practice Projects
            </h1>
            <p className="opacity-90">
              Main Next.js aur Tailwind CSS ke projects practice kar rahi hoon.
              Yeh projects meri learning ka hissa hai.
            </p>
          
          </div>
        </div>
      </div>

    )
}

export default page