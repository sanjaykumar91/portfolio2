export default function Home() {
  return (
    <main className="py-40 px-6 max-w-5xl mx-auto text-center text-white">

      {/* MAIN TITLE */}
      <h1
        className="text-6xl font-extrabold mb-8 leading-tight
                   bg-gradient-to-r from-cyan-300 via-blue-500 to-purple-500
                   bg-clip-text text-transparent
                   drop-shadow-[0_0_30px_rgba(56,189,248,0.45)]"
      >
        Hey, I'm Sanjay Kumar
      </h1>

      {/* SUBTITLE */}
      <p
        className="text-[21px] text-gray-300 leading-[1.8] max-w-3xl mx-auto mb-12
                   drop-shadow-[0_0_15px_rgba(0,0,0,0.4)]"
      >
        A passionate{" "}
        <span className="text-cyan-300 font-semibold">Full-Stack Developer</span>{" "}
        crafting fast, modern and scalable applications with{" "}
        <span className="text-blue-400 font-semibold">C++</span>,{" "}
        <span className="text-orange-400 font-semibold">Java (Spring Boot)</span>,{" "}
        <span className="text-cyan-300 font-semibold">Next.js</span>, and{" "}
        <span className="text-yellow-300 font-semibold">MySQL</span>.  
        Turning ideas into beautiful digital experiences.
      </p>

      {/* CALL-TO-ACTION BUTTONS */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-7 mt-10">

        {/* PROJECT BUTTON */}
        <a
          href="/projects"
          className="px-10 py-4 text-lg font-bold rounded-xl text-black
                     bg-gradient-to-r from-cyan-300 to-cyan-500
                     shadow-[0_0_25px_rgba(56,189,248,0.45)]
                     hover:scale-105 hover:shadow-[0_0_35px_rgba(56,189,248,0.65)]
                     transition-all"
        >
          View My Projects
        </a>

        {/* CONTACT BUTTON */}
        <a
          href="/contact"
          className="px-10 py-4 text-lg font-bold rounded-xl 
                     border border-cyan-400 text-cyan-300 
                     hover:bg-cyan-400 hover:text-black hover:scale-105
                     shadow-[0_0_20px_rgba(56,189,248,0.35)]
                     hover:shadow-[0_0_35px_rgba(56,189,248,0.55)]
                     transition-all"
        >
          Contact Me
        </a>

      </div>

    </main>
  );
}
