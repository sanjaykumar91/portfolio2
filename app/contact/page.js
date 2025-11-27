export default function Contact() {
  return (
    <main className="py-20 px-6 max-w-6xl mx-auto text-white">

      {/* MAIN TITLE */}
      <h1
        className="text-5xl font-extrabold text-center mb-14 
                   bg-gradient-to-r from-cyan-300 via-blue-500 to-purple-500
                   bg-clip-text text-transparent 
                   drop-shadow-[0_0_25px_rgba(56,189,248,0.45)]"
      >
        Get In Touch
      </h1>

      {/* TWO BOX LAYOUT */}
      <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-12 items-stretch">

        {/* LEFT SECTION */}
        <div
          className="p-10 rounded-3xl bg-white/5 border border-white/10 
                     backdrop-blur-2xl shadow-[0_0_40px_rgba(56,189,248,0.15)]
                     hover:shadow-[0_0_55px_rgba(56,189,248,0.25)]
                     transition-all flex flex-col"
        >
          <h2 className="text-3xl font-bold text-cyan-300 text-center mb-8">
            Let's Work Together
          </h2>

          <p className="text-gray-300 text-[18px] leading-relaxed mb-10 text-center">
            Feel free to reach out for projects, collaborations, freelance work,
            or even if you just want to say hi. I love meeting new people and
            discussing exciting ideas.
          </p>

          {/* CONTACT INFO */}
          <div className="space-y-6 mt-auto">

            {/* EMAIL */}
            <div
              className="p-5 rounded-xl bg-black/30 border border-white/10 cursor-pointer
                         hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(56,189,248,0.45)]
                         transition-all"
            >
              <p className="font-semibold text-white mb-1">Email</p>
              <p className="text-gray-300 text-[17px]">sasanjay390@gmail.com</p>
            </div>

            {/* PHONE */}
            <div
              className="p-5 rounded-xl bg-black/30 border border-white/10 cursor-pointer
                         hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(56,189,248,0.45)]
                         transition-all"
            >
              <p className="font-semibold text-white mb-1">Phone</p>
              <p className="text-gray-300 text-[17px]">+91 63799 34824</p>
            </div>

            {/* LOCATION */}
            <div
              className="p-5 rounded-xl bg-black/30 border border-white/10 cursor-pointer
                         hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(56,189,248,0.45)]
                         transition-all"
            >
              <p className="font-semibold text-white mb-1">Location</p>
              <p className="text-gray-300 text-[17px]">Tamil Nadu, India</p>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION - FORM */}
        <div
          className="p-10 rounded-3xl bg-white/5 border border-white/10 
                     backdrop-blur-2xl shadow-[0_0_40px_rgba(56,189,248,0.15)]
                     hover:shadow-[0_0_55px_rgba(56,189,248,0.25)]
                     transition-all flex flex-col"
        >
          <h2 className="text-3xl font-bold text-cyan-300 text-center mb-8">
            Send a Message
          </h2>

          <form className="flex flex-col gap-7 flex-grow">

            {/* NAME FIELD */}
            <input
              type="text"
              placeholder="Your Name"
              className="px-5 py-4 rounded-xl bg-black/30 border border-white/20 
                         text-white text-[16px]
                         placeholder-gray-400 focus:outline-none 
                         focus:border-cyan-400 focus:shadow-[0_0_18px_rgba(56,189,248,0.45)]
                         transition-all"
            />

            {/* EMAIL FIELD */}
            <input
              type="email"
              placeholder="Your Email"
              className="px-5 py-4 rounded-xl bg-black/30 border border-white/20 
                         text-white text-[16px]
                         placeholder-gray-400 focus:outline-none 
                         focus:border-cyan-400 focus:shadow-[0_0_18px_rgba(56,189,248,0.45)]
                         transition-all"
            />

            {/* MESSAGE FIELD */}
            <textarea
              rows={7}
              placeholder="Your Message"
              className="px-5 py-4 rounded-xl bg-black/30 border border-white/20 
                         text-white text-[16px] flex-grow
                         placeholder-gray-400 focus:outline-none 
                         focus:border-cyan-400 focus:shadow-[0_0_25px_rgba(56,189,248,0.45)]
                         transition-all"
            />

            {/* SEND BUTTON */}
            <button
              type="submit"
              className="w-full py-4 mt-2 text-xl font-bold rounded-xl
                         bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600
                         hover:opacity-90 hover:scale-[1.03]
                         shadow-[0_0_25px_rgba(56,189,248,0.45)]
                         transition-all"
            >
              Send Message
            </button>

          </form>
        </div>
      </div>
    </main>
  );
}
