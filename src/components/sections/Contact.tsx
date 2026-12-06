export const Contact = () => {
  return (
    <section 
    id="contact"
    className="flex min-h-screen items-center px-4 py-24 text-gray-100">
      <div className="mx-auto w-full max-w-3xl text-center">
        <h1 className="mb-6 bg-gradient-to-r from-green-300 to-yellow-300 bg-clip-text text-4xl font-bold text-transparent md:text-6xl">
          Kontakt & Länkar
        </h1>

        <p className="mx-auto mb-10 max-w-xl text-lg text-gray-300">
          Vill komma i kontakt med mig?
          Skicka gärna ett mejl eller besök någon av mina profiler.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">


            <a
            href="mailto:vikstromav@gmail.com"
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-green-300/50 hover:bg-white/10"
            >
            <h2 className="mb-2 text-xl font-semibold text-green-300">E-post</h2>
            <p className="text-gray-300">vikstromav@gmail.com</p>
            </a>


            <a
            href="https://github.com/axelvikstrom"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-green-300/50 hover:bg-white/10"
            >
            <h2 className="mb-2 text-xl font-semibold text-green-300">GitHub</h2>
            <p className="text-gray-300">Se mina projekt</p>
            </a>

            <a
            href="https://www.linkedin.com/in/axel-vikstr%C3%B6m-64230711b/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-green-300/50 hover:bg-white/10"
            >
            <h2 className="mb-2 text-xl font-semibold text-green-300">LinkedIn</h2>
            <p className="text-gray-300">Besök min LinkedIn-profil</p>
            </a>

            <a
            href="https://leetcode.com/u/wikatron/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-green-300/50 hover:bg-white/10"
            >
            <h2 className="mb-2 text-xl font-semibold text-green-300">LeetCode</h2>
            <p className="text-gray-300">Besök min LeetCode profil</p>
            </a>



        </div>
      </div>
    </section>
  );
};