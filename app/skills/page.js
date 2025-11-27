export default function Skills() {
  const skills = [
    { name: "C++", color: "text-blue-400" },
    { name: "Java (Spring Boot)", color: "text-orange-400" },
    { name: "Next.js", color: "text-cyan-300" },
    { name: "React", color: "text-cyan-400" },
    { name: "TypeScript", color: "text-sky-300" },
    { name: "MySQL", color: "text-yellow-300" },
    { name: "REST APIs", color: "text-green-300" },
    { name: "Git & GitHub", color: "text-gray-300" },
  ];

  return (
    <main className="py-24 px-6 max-w-6xl mx-auto text-white">

      {/* PAGE TITLE */}
      <h1
        className="text-5xl font-extrabold text-center mb-14
                   bg-gradient-to-r from-cyan-300 via-blue-500 to-purple-500
                   bg-clip-text text-transparent
                   drop-shadow-[0_0_25px_rgba(56,189,248,0.45)]"
      >
        Skills & Technologies
      </h1>

      {/* GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="
              group p-[2px] rounded-2xl 
              bg-gradient-to-br from-cyan-400/20 via-blue-500/20 to-purple-600/20
              hover:from-cyan-400 hover:via-blue-500 hover:to-purple-600
              transition-all duration-300
              shadow-[0_0_18px_rgba(56,189,248,0.25)]
              hover:shadow-[0_0_35px_rgba(56,189,248,0.55)]
              cursor-pointer
            "
          >
            {/* INNER CARD */}
            <div
              className="rounded-2xl bg-black/40 border border-white/10 backdrop-blur-xl
                         flex items-center justify-center py-6
                         transition-all group-hover:scale-105"
            >
              <span
                className={`${skill.color} text-lg font-semibold group-hover:scale-110 transition-transform`}
              >
                {skill.name}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* SMALL NOTE */}
      <p className="text-center text-gray-400 text-sm mt-12">
        Always learning. Always upgrading. 🚀
      </p>
    </main>
  );
}
