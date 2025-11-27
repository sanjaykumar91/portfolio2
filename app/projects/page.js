export default function Projects() {
  const projects = [
    {
      title: "Upgrade-Style Web App",
      desc: "Modern responsive web app built using Next.js with glowing UI, animations and smooth transitions.",
      code: "https://github.com/yourrepo",
      demo: "#",
    },
    {
      title: "Spring Boot REST API",
      desc: "RESTful backend API developed using Java Spring Boot with authentication and database integration.",
      code: "https://github.com/yourrepo",
      demo: "#",
    },
    {
      title: "C++ Portfolio Backend",
      desc: "High-performance backend modules written in modern C++ for real-time operations within the portfolio.",
      code: "https://github.com/yourrepo",
      demo: "#",
    },
  ];

  return (
    <main className="py-24 px-6 max-w-6xl mx-auto text-white">

      {/* PAGE TITLE */}
      <h1
        className="text-5xl font-extrabold text-center mb-14
                   bg-gradient-to-r from-cyan-300 via-blue-500 to-purple-500 
                   text-transparent bg-clip-text
                   drop-shadow-[0_0_25px_rgba(56,189,248,0.45)]"
      >
        My Projects
      </h1>

      {/* PROJECTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {projects.map((p, i) => (
          <div
            key={i}
            className="
              group p-[2px] rounded-3xl 
              bg-gradient-to-br from-cyan-400/30 via-blue-500/30 to-purple-500/30
              hover:from-cyan-400 hover:via-blue-500 hover:to-purple-500
              transition-all 
              shadow-[0_0_25px_rgba(56,189,248,0.35)]
              hover:shadow-[0_0_40px_rgba(56,189,248,0.55)]
            "
          >
            {/* CARD CONTENT */}
            <div
              className="p-8 rounded-3xl bg-black/40 backdrop-blur-xl h-full
                         border border-white/10 flex flex-col"
            >
              <h3 className="text-2xl font-bold text-cyan-300 mb-4">
                {p.title}
              </h3>

              <p className="text-gray-300 leading-relaxed flex-grow">
                {p.desc}
              </p>

              {/* BUTTONS */}
              <div className="flex gap-4 mt-8">
                <a
                  href={p.code}
                  target="_blank"
                  className="flex-1 py-3 rounded-xl text-black font-semibold text-center
                             bg-gradient-to-r from-cyan-300 to-cyan-500
                             shadow-[0_0_18px_rgba(56,189,248,0.4)]
                             hover:scale-105 transition"
                >
                  Code
                </a>

                <a
                  href={p.demo}
                  target="_blank"
                  className="flex-1 py-3 rounded-xl text-cyan-300 font-semibold text-center
                             border border-cyan-400 
                             hover:bg-cyan-400 hover:text-black hover:scale-105
                             shadow-[0_0_18px_rgba(56,189,248,0.3)]
                             transition"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
