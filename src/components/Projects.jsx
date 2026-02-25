export default function Projects(){
  return(
    <section id="projects" className="py-24 px-6 text-center">
      <h2 className="text-3xl font-bold text-indigo-400">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8 mt-10">

        <a href="https://github.com/Roshan7-1/AI-Powered-PC-Builder" target="_blank" rel="noopener noreferrer">
          <div className="bg-slate-800 p-6 rounded-xl hover:scale-105 transition cursor-pointer">
            <h3 className="text-xl font-bold">AI Powered PC Builder</h3>
            <p className="text-gray-400 mt-2">Dynamic PC configuration using MERN stack.</p>
          </div>
        </a>

        <a href="https://github.com/Roshan7-1/EQZONE" target="_blank" rel="noopener noreferrer">
          <div className="bg-slate-800 p-6 rounded-xl hover:scale-105 transition cursor-pointer">
            <h3 className="text-xl font-bold">EQZone</h3>
            <p className="text-gray-400 mt-2">Personalized audio tuning platform.</p>
          </div>
        </a>

        <a href="https://github.com/Roshan7-1/AirbnbClone" target="_blank" rel="noopener noreferrer">
          <div className="bg-slate-800 p-6 rounded-xl hover:scale-105 transition cursor-pointer">
            <h3 className="text-xl font-bold">Airbnb Clone</h3>
            <p className="text-gray-400 mt-2">Full-stack Airbnb clone with authentication & booking.</p>
          </div>
        </a>

        <a href="https://github.com/Roshan7-1/MovieTrailerApp" target="_blank" rel="noopener noreferrer">
          <div className="bg-slate-800 p-6 rounded-xl hover:scale-105 transition cursor-pointer">
            <h3 className="text-xl font-bold">Movie Trailer App</h3>
            <p className="text-gray-400 mt-2">Search and watch movie trailers using API integration.</p>
          </div>
        </a>

      </div>
    </section>
  )
}