
export default function Navbar(){
  return(
    <div className="fixed w-full bg-slate-900/60 backdrop-blur border-b border-white/10 flex justify-between px-8 py-4 z-50">
      <h1 className="text-xl font-bold text-indigo-400">Roshan</h1>
      <div className="space-x-6 hidden md:block">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </div>
    </div>
  )
}
