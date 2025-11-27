import Link from "next/link";
import Image from "next/image";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Home() {
  return (
    <main className="py-24 px-6 max-w-7xl mx-auto text-white">

      {/* MAIN TITLE */}
      <section className="text-center mb-20">
        <h1 className="text-6xl font-extrabold mb-6 
                       bg-gradient-to-r from-cyan-300 via-blue-500 to-purple-500 
                       bg-clip-text text-transparent
                       drop-shadow-[0_0_25px_rgba(56,189,248,0.45)]
                       tracking-tight">
          Welcome to My Portfolio
        </h1>

        <p className="text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Junior Full-Stack Developer skilled in{" "}
          <span className="text-blue-400 font-semibold">C++</span>,{" "}
          <span className="text-yellow-400 font-semibold">Java</span> and 
          modern frameworks — I craft fast, scalable & elegant apps.
        </p>
      </section>

      {/* PROFILE IMAGE */}
      <div className="flex justify-center mb-16">
        <div className="p-1.5 rounded-full 
                        bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600
                        shadow-[0_0_40px_rgba(56,189,248,0.4)]">
          <Image
            src="/images/sanjaykumar.jpg"
            alt="Profile"
            width={300}
            height={300}
            className="rounded-full object-cover 
                       shadow-[0_0_35px_rgba(56,189,248,0.45)] 
                       hover:scale-105 transition-transform"
          />
        </div>
      </div>

      {/* SOCIAL ICONS */}
      <div className="flex items-center justify-center gap-10 text-4xl mb-14">
        <a href="mailto:sasanjay390@gmail.com" className="hover:text-cyan-400 transition-all">
          <FaEnvelope />
        </a>
        <a href="https://github.com" className="hover:text-cyan-400 transition-all">
          <FaGithub />
        </a>
        <a href="https://linkedin.com" className="hover:text-cyan-400 transition-all">
          <FaLinkedin />
        </a>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex justify-center gap-8 mb-20">
        <Link
          href="/projects"
          className="px-10 py-4 rounded-2xl text-black font-bold text-lg
                     bg-gradient-to-r from-cyan-300 to-cyan-500
                     hover:scale-105 shadow-[0_0_25px_rgba(56,189,248,0.4)]
                     transition-all"
        >
          View Projects
        </Link>

        <a
          href="/resume.pdf"
          className="px-10 py-4 rounded-2xl text-white font-bold text-lg
                     border border-cyan-400/60 bg-white/5
                     hover:bg-cyan-400 hover:text-black hover:scale-105
                     shadow-[0_0_25px_rgba(56,189,248,0.3)]
                     backdrop-blur-xl transition-all"
        >
          Download Resume
        </a>
      </div>

      {/* WHAT I DO */}
      <section className="max-w-4xl mx-auto mb-20
                          bg-white/5 border border-white/10 rounded-3xl 
                          backdrop-blur-xl p-12
                          shadow-[0_0_30px_rgba(56,189,248,0.25)]
                          hover:shadow-[0_0_40px_rgba(56,189,248,0.35)]
                          transition-all">
        <h2 className="text-4xl font-bold text-cyan-300 mb-5">What I Do</h2>
        <p className="text-gray-300 text-lg leading-relaxed">
          I specialize in building modern, responsive digital experiences.
          From front-end UI/UX to backend API engineering — I create clean,
          scalable and secure applications with high attention to detail.
        </p>
      </section>

      {/* TECH STACK */}
      <h2 className="text-4xl font-bold text-cyan-300 text-center mb-10">
        Tech Stack
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mx-auto max-w-4xl">
        {[
          "C++ (OOP, STL)",
          "Java / Spring Boot",
          "Next.js & React.js",
          "MySQL Databases",
          "REST API Development",
          "Git & GitHub",
        ].map((tech, i) => (
          <div
            key={i}
            className="p-7 rounded-2xl bg-white/5 border border-white/10
                       backdrop-blur-xl shadow-[0_0_25px_rgba(56,189,248,0.2)]
                       hover:shadow-[0_0_35px_rgba(56,189,248,0.4)]
                       hover:scale-105 transition-all text-lg 
                       font-medium text-gray-200"
          >
            {tech}
          </div>
        ))}
      </div>

    </main>
  );
}
