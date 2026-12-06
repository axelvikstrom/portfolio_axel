const projects = [

  {
    title: "Portfolio - hemsida",
    description: "Personlig hemsida för visning av projekt, utbildning, etc",
    status: "Färdigställd",
    technologies: ["React", "TypeScript", "JavaScript", "Vite", "Tailwind CSS"],
    github: "https://github.com/axelvikstrom/portfolio_axel"

  },

  {
    title: "PC Builder",
    description:"En webbapp där användare kan sätta ihop en dator och kontrollera att komponenterna passar ihop.",
    status: "Pågående",
    technologies: ["React", "TypeScript", "Vite"],
    github: "https://github.com/axelvikstrom/pc-builder-sweden",
  },

  {
    title: "Konsthall Tornedalen",
    description: "Projektarbete under kursen Interaktionsdesign & Programmering - D0027E",
    status: "Färdigställd",
    technologies: ["Java", "HTML", "CSS", "JavaScript", "Spring boot", "Thymeleaf", "MySQL", "Spring Data JPA", "Lombok"],
    github: "https://github.com/Fabbediklabbe/Konsthall-Tornedalen"

  },

  {
    title: "Human-AI Collaboration: En studie om hur generativ AI kan stödja prototyputveckling inom systemutveckling",
    Status: "Publicerat",
    description:
      "Examensarbete C-uppsats",
    technologies: ["TOGAF", "Lovable", "GenAI", "Verksamhetsanalys"],
    github: "https://ltu.diva-portal.org/smash/record.jsf?pid=diva2%3A2086515&dswid=2034",
  },
];

export const Projects = () => {
  return (
    <section 

    id ="projects" 
    className="min-h-screen px-4 py-24 text-gray-100">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 bg-gradient-to-r from-green-300 to-yellow-300 bg-clip-text text-center text-4xl font-bold text-transparent md:text-6xl">
          Mina projekt
        </h1>

        <p className="mb-12 text-center text-gray-400">
          Här är några projekt jag har arbetat med.
        </p>

        

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                 <h2 className="text-2xl font-bold">{project.title}</h2>

                        {project.status && (
                        <span className="rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3 py-1 text-sm text-yellow-300">
                        {project.status}
                        </span>
                    )}
                </div>

              <p className="mb-5 text-gray-300">{project.description}</p>

              <div className="mb-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 px-3 py-1 text-sm text-green-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-300 hover:text-yellow-300"
              >
                Visa Projekt →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};