export default function Hero(){
  return(
    <section className="h-screen flex flex-col justify-center items-center text-center px-6">
      
      <h1 className="text-5xl md:text-6xl font-bold leading-tight">
        Hi, I'm <span className="text-indigo-400">Roshan Ghogare</span>
      </h1>

      <p className="mt-6 text-gray-300 max-w-2xl mx-auto leading-relaxed text-lg">
        MCA student with a strong foundation in{" "}
        <span className="font-semibold text-white">
          Java, SQL, Java Script, HTML ,CSS and REST APIs
        </span>. 
        Hands-on experience in building applications using{" "}
        <span className="font-semibold text-white">
          React.js, Node.js, Express.js, and MongoDB
        </span>. 
        Interested in{" "}
        <span className="font-semibold text-white">
          web development, java developer, clean UI, and real-world problem solving
        </span>.
      </p>

      <div className="mt-10 flex gap-4">
        <a href="#projects" className="bg-indigo-500 px-6 py-2 rounded-lg hover:scale-105 transition">
          View Projects
        </a>
        <a href="/resume.pdf" className="border px-6 py-2 rounded-lg hover:bg-white hover:text-black transition">
          Download Resume
        </a>
      </div>

    </section>
  )
}