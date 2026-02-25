
export default function Skills(){
  const skills=["Java","SQL","React","Node","MongoDB","JavaScript"];
  return(
    <section id="skills" className="py-24 text-center">
      <h2 className="text-3xl font-bold text-indigo-400">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4 mt-8">
        {skills.map((s,i)=>(
          <div key={i} className="bg-slate-800 px-6 py-3 rounded-xl hover:scale-110 transition">{s}</div>
        ))}
      </div>
    </section>
  )
}
