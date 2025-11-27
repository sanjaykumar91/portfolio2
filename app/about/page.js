import Image from "next/image";

export default function About() {
  return (
    <main className="py-24 px-6 max-w-4xl mx-auto text-white">

      {/* PAGE TITLE (Matches Skills / Projects / Home) */}
      <h1
        className="text-5xl font-extrabold text-center mb-14
                   bg-gradient-to-r from-cyan-300 via-blue-500 to-purple-500
                   bg-clip-text text-transparent
                   drop-shadow-[0_0_25px_rgba(56,189,248,0.45)]"
      >
        About Me
      </h1>

      {/* CARD */}
      <div
        className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl
                   shadow-[0_0_35px_rgba(56,189,248,0.25)]
                   hover:shadow-[0_0_45px_rgba(56,189,248,0.35)]
                   transition-all duration-300"
      >

        {/* PROFILE SECTION */}
        <div className="flex flex-col items-center mb-10">
          <Image
            src="/images/hell.jpg"
            width={260}
            height={260}
            alt="Profile Image"
            className="rounded-full object-cover
                       shadow-[0_0_35px_rgba(56,189,248,0.6)]
                       border border-cyan-400"
          />

          <h2 className="text-3xl font-bold mt-5 text-cyan-200 tracking-wide">
            Sanjay Kumar
          </h2>
        </div>

        {/* ABOUT TEXT */}
        <p className="text-lg leading-8 text-gray-300 mb-6">
          I’m a passionate{" "}
          <span className="text-cyan-300 font-semibold">Full-Stack Developer</span>{" "}
          who enjoys building fast, modern, and user-friendly web applications.
          My work focuses on writing clean code and creating meaningful digital experiences.
        </p>

        <p className="text-lg leading-8 text-gray-300 mb-6">
          I specialize in{" "}
          <span className="text-blue-400 font-semibold">C++</span>,{" "}
          <span className="text-orange-400 font-semibold">Java (Spring Boot)</span>,{" "}
          and versatile modern web frameworks like{" "}
          <span className="text-cyan-400 font-semibold">React</span> and{" "}
          <span className="text-cyan-300 font-semibold">Next.js</span>.  
          I also use{" "}
          <span className="text-yellow-300 font-semibold">MySQL</span>{" "}
          to structure and scale backend systems.
        </p>

        <p className="text-lg leading-8 text-gray-300">
          I love creating smooth UI animations, interactive experiences, and
          scalable backend systems. My goal is to grow as a developer, solve real
          problems, and build projects that make a real impact.
        </p>
      </div>
    </main>
  );
}
