import Navbar from "../components/Navbar.jsx";
import Timeline from "../components/Timeline.jsx";
import portrait from "../assets/hugo-poisot.webp";
import { contact, education, experiences, projects, skills } from "../data/profile.js";

function Experience({ id, company, role, period, results, missions }) {
  return (
    <article id={id} className="entry grid gap-x-12 gap-y-6 py-10 md:grid-cols-[17rem_1fr]">
      <header>
        <h3 className="wide text-2xl leading-tight font-bold">{role}</h3>
        <p className="mt-2 font-medium">{company}</p>
        <p className="text-slate">{period}</p>
      </header>
      <div>
        {results && (
          <ul className="mb-8 grid gap-4 rounded-lg bg-marigold px-6 py-5 sm:grid-cols-3 sm:gap-6">
            {results.map((result) => (
              <li key={result.value}>
                <strong className="wide block text-xl font-bold">{result.value}</strong>
                <span className="text-[0.95rem] leading-snug">{result.label}</span>
              </li>
            ))}
          </ul>
        )}
        <ul className="max-w-[68ch] space-y-5">
          {missions.map((mission) => (
            <li key={mission.title}>
              <h4 className="font-semibold">{mission.title}</h4>
              <p className="text-slate">{mission.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Home() {
  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>
      <Navbar />

      <main id="contenu">
        <section id="accueil" className="bg-petrol text-white">
          <div className="wrap grid items-center gap-x-16 gap-y-8 pt-8 pb-10 sm:grid-cols-[1fr_auto] md:pt-12">
            <div>
              <h1>
                <span className="wide block text-[clamp(2.75rem,7.2vw,5.75rem)] leading-[0.98] font-extrabold tracking-[-0.03em]">
                  Hugo Poisot
                </span>
                <span className="mt-4 block text-2xl font-medium text-marigold md:text-3xl">Chef de projet IT</span>
              </h1>
              <p className="mt-5 max-w-[52ch] text-lg text-mist">
                Ancien développeur full stack, je pilote des projets informatiques du recueil des besoins au
                déploiement, et j’accompagne les équipes dans le changement.
              </p>
              <p className="mt-3 text-lg">Basé en Île-de-France, à la recherche de nouvelles opportunités.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#contact" className="button bg-marigold text-ink hover:bg-white">
                  Me contacter
                </a>
                <a href={contact.cv} download="CV-Hugo-Poisot.pdf" className="button border-white/40 hover:border-white">
                  Télécharger mon CV
                </a>
                <a href={contact.linkedin} className="button border-white/40 hover:border-white">
                  Voir mon LinkedIn
                </a>
              </div>
            </div>
            <img
              src={portrait}
              alt="Portrait de Hugo Poisot"
              width="800"
              height="1000"
              className="order-first h-auto w-32 rounded-lg sm:order-none sm:w-56 md:w-72"
            />
          </div>
          <div className="wrap pb-12">
            <Timeline />
          </div>
        </section>

        <section id="experiences" className="wrap pt-20 pb-10">
          <h2 className="section-title">Expériences</h2>
          <div className="mt-4 divide-y divide-line">
            {experiences.map((experience) => (
              <Experience key={experience.id} {...experience} />
            ))}
          </div>
        </section>

        <section id="competences" className="bg-foam py-20">
          <div className="wrap">
            <h2 className="section-title">Compétences</h2>
            <dl className="mt-10 space-y-9">
              {skills.map((group) => (
                <div key={group.title} className="grid gap-x-12 gap-y-3 md:grid-cols-[17rem_1fr]">
                  <dt className="text-xl font-semibold">{group.title}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item} className="rounded-md bg-white px-3 py-1.5">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="formation" className="wrap pt-20 pb-10">
          <h2 className="section-title">Formation</h2>
          <div className="mt-4 divide-y divide-line">
            {education.map((item) => (
              <article key={item.id} id={item.id} className="entry grid gap-x-12 gap-y-2 py-8 md:grid-cols-[17rem_1fr]">
                <p className="text-slate">{item.period}</p>
                <div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="font-medium">{item.school}</p>
                  <p className="mt-2 max-w-[68ch] text-slate">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projets" className="wrap pt-10 pb-24">
          <h2 className="section-title">Projets</h2>
          <div className="mt-10 grid gap-12 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className="border-l-4 border-petrol pl-6">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="text-slate">{project.context}</p>
                <p className="mt-3">{project.text}</p>
                <p className="mt-3 text-slate">Réalisé avec {project.stack}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-petrol py-20 text-white">
          <div className="wrap">
            <h2 className="section-title">Me contacter</h2>
            <p className="mt-4 max-w-[56ch] text-lg text-mist">
              Un poste de chef de projet IT à pourvoir ou une question sur mon parcours&nbsp;? Écrivez-moi.
            </p>
            <p className="mt-8">
              <a
                href={`mailto:${contact.email}`}
                className="wide text-[clamp(1.25rem,4.5vw,2.75rem)] font-bold break-words text-marigold underline decoration-2 underline-offset-8 hover:text-white"
              >
                {contact.email}
              </a>
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={contact.cv} download="CV-Hugo-Poisot.pdf" className="button border-white/40 hover:border-white">
                Télécharger mon CV
              </a>
              <a href={contact.linkedin} className="button border-white/40 hover:border-white">
                LinkedIn
              </a>
              <a href={contact.github} className="button border-white/40 hover:border-white">
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-petrol text-mist">
        <p className="wrap py-6 text-sm">© {new Date().getFullYear()} Hugo Poisot</p>
      </footer>
    </>
  );
}

export default Home;
