const skills = [
  {
    category: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "JavaFX"],
  },
  {
    category: "Backend",
    items: ["Java", "Spring Boot", "C#", "Python"],
  },
  {
    category: "Databaser",
    items: ["SQL", "MySQL"],
  },
  {
    category: "Övrigt",
    items: ["Git/GitHub", "Windows", "Kali", "Generativ AI", "LaTeX"],
  },
];

const courses = [
  "Databaser I - D0004N",
  "Utveckling av Informationssytem - D0020N",
  "Programutveckling med Java I - D0019N",
  "Design av IT - I0006N",
  "Objektorienterad analys och design -  D0006N",
  "Databaser II - D0005N",
  "Programuteckling med Java II - D0024E",
  "Test av IT-system -I0015N",
  "Introduktion till artificiell intelligens - D0030E",
  "Informationssäkerhet - A0004N",
  "Webbutveckling I -D0015D",
  "Säkerhetsarkitektur -A0001E",
  "Affärssystem ERP - D0026E",
  "Datakommunikation i informationssystem - D0025N",
  "Interaktionsdesign & Programmering - D0027E",
  "IT-Projekt - D0021N",
  "Enterprise Architecture & SOA - D0031N",
  "Data Mining - D0025E",
  "Forskningsmetoder inom informationssystem - D0023E",
  "Geografiska informationsteknik - L0020B",
  "Introduktion till programmering och C#",
  "Introduction to Information Security - A0002E",
  "Applied Computer Security - A7010E",
];

const leetcodeSolved = 6; // Ändra siffran när du löser fler problem

export const About = () => {
  return (
    <section id="about" className="min-h-screen px-4 py-24 text-gray-100">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 bg-gradient-to-r from-green-300 to-yellow-300 bg-clip-text text-center text-4xl font-bold text-transparent md:text-6xl">
          Om mig
        </h1>

        <p className="mx-auto mb-16 max-w-3xl text-center text-lg text-gray-300">
          Här kan du läsa om min utbildning och min arbetslivserfarenhet.
        </p>

        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="mb-6 text-2xl font-bold">Utbildning</h2>

            <article className="mb-6 border-l-2 border-green-300 pl-4">
              <p className="text-sm text-gray-400">2026–pågående</p>
              <h3 className="font-semibold">
                Masterprogram i informationssäkerhet
              </h3>
              <p className="text-gray-300">
                Luleå tekniska universitet · 120 hp
              </p>
            </article>

            <article className="mb-6 border-l-2 border-green-300 pl-4">
              <p className="text-sm text-gray-400">2023–2026</p>
              <h3 className="font-semibold">
                Kandidatexamen i systemvetenskap
              </h3>
              <p className="text-gray-300">
                Luleå tekniska universitet · 180 hp
              </p>
            </article>

            <article className="border-l-2 border-green-300 pl-4">
              <p className="text-sm text-gray-400">2016–2019</p>
              <h3 className="font-semibold">Ekonomiprogrammet</h3>
              <p className="text-gray-300">
                Luleå gymnasieskola · Företagsekonomi
              </p>
            </article>
          </div>

          <div>
            <h2 className="mb-6 text-2xl font-bold">
              Arbetslivserfarenhet
            </h2>

            <article className="mb-6 border-l-2 border-yellow-300 pl-4">
              <p className="text-sm text-gray-400">
                2023–nu · vid behov under studierna
              </p>
              <h3 className="font-semibold">
                Senior Operator · Norse Diamond Drilling AS
              </h3>
              <p className="mt-2 text-gray-300">
                Arbetar med geotekniska undersökningar och provtagning,
                kundkontakt och samordning av fältarbete i Norge, Finland och
                Sverige.
              </p>
            </article>

            <article className="border-l-2 border-yellow-300 pl-4">
              <p className="text-sm text-gray-400">2018–2022</p>
              <h3 className="font-semibold">
                Försteman/Operatör · Prospekterings Teknik i Norr AB
              </h3>
              <p className="mt-2 text-gray-300">
                Planerade och samordnade arbete, följde säkerhetsrutiner och
                introducerade ny personal. Arbetade i projekt åt LKAB och
                Boliden.
              </p>
            </article>
          </div>
        </div>

        <div className="mt-16 space-y-4">
          <h2 className="mb-6 text-2xl font-bold">Tekniker</h2>

          {skills.map((group) => (
            <p key={group.category}>
              <strong className="text-green-300">{group.category}:</strong>{" "}
              <span className="text-gray-300">
                {group.items.join(" · ")}
              </span>
            </p>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">Avklarade kurser</h2>

          <div className="flex flex-wrap gap-2">
            {courses.map((course) => (
              <span
                key={course}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300"
              >
                {course}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-16">
  <h2 className="mb-4 text-2xl font-bold">LeetCode</h2>

  <p className="text-gray-300">
    Lösta problem:{" "}
    <span className="font-bold text-green-300">{leetcodeSolved}</span>
  </p>

  <a
    href="https://leetcode.com/u/wikatron/"
    target="_blank"
    rel="noopener noreferrer"
    className="mt-3 inline-block text-green-300 transition-colors hover:text-yellow-300"
  >
    Se min LeetCode-profil →
  </a>
</div>
      </div>
    </section>
  );
};