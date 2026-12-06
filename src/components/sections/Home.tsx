export const Home = () => {
  return <section
      id="home"
      className="relative flex min-h-screen items-center justify-center"
    >
      <div className="z-10 px-4 text-center">
        
        <h1 className="mb-6 bg-gradient-to-r from-green-300 to-yellow-300 bg-clip-text text-transparent text-5xl font-bold leading-right md:text-7xl">
          Hej jag är Axel
        </h1>
       <div className="mb-8 flex justify-center gap-3 sm:gap-6">
  <div className="h-40 w-40 overflow-hidden rounded-full border-2 border-green-300 shadow-lg sm:h-48 sm:w-48 md:h-64 md:w-64">
    <img
      src="/bild1.png"
      alt="Bild på Axel"
      className="h-full w-full scale-160 object-cover object-center"
    />
  </div>

  <div className="h-40 w-40 overflow-hidden rounded-full border-2 border-green-300 shadow-lg sm:h-48 sm:w-48 md:h-64 md:w-64">
    <img
      src="/bild2.png"
      alt="En annan bild på Axel"
      className="h-full w-full object-cover object-center"
    />
  </div>
</div>

        <p className="tex-gray-500 text-lg mb-8 max-w-lg mx-auto">
         Jag är 26 år och har en kandidatexamen i Systemvetenskap och läser just nu en M.Sc i Informationssäkerhet på
         Luleå tekniska universitet. Jag gillar att utveckla användabara lösningar och utforska hur teknik kan lösa
         verkliga problem. Här kan du läsa mer om min utbildning och se några av mina projekt. Min fritid spenderar
         jag gärna i vår svenska fjällvärld där jag gillar att sportfiska.
        </p>
        <div className="flex justify-center space-x-4">
            <a 
            href="#projects" 
            className="bg-green-600 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden 
            hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(49, 130, 246, 0.4)]"
            >
            Visa Projekt 
            </a>
              <a 
            href="#contact" 
            className="border border-green-600/50 text-green-500 py-3 px-6 rounded font-medium transtion-all duration-200
            hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(49, 130, 246, 1)] hover:bg-green-500/10"
            >
            Kontakta mig 
            </a>
        </div>
      </div>
    </section>
  ;
};