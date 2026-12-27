import { NearestPharmacy } from './components/NearestPharmacy'
import { courses, experience, featured, profile, projects, skills, vision } from './data/profile'

export default function App() {
  return (
    <>
      <header className="top">
        <a className="brand" href="#inicio">{profile.name}</a>
        <nav aria-label="Principal">
          <a href="#experiencia">Experiencia</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="pitch">
            <img className="photo" src={profile.photo} alt="Luis Carvajal" width="480" height="480" />
            <h1>{profile.headline}</h1>
            <p>{profile.intro}</p>
            <p>{profile.location}</p>
            <div className="actions">
              <a className="button" href="#experiencia">Ver experiencia</a>
              <a className="button plain" href={profile.github}>GitHub</a>
            </div>
          </div>
          <NearestPharmacy />
        </section>

        <section className="band" id="experiencia">
          <h2>Experiencia</h2>
          <ul className="rows">
            {experience.map((j) => (
              <li key={j.company}>
                <div>
                  <h3>{j.company}</h3>
                  <p>{j.role}</p>
                </div>
                <div>
                  {j.summary && <p>{j.summary}</p>}
                  {j.tech.length > 0 && <p className="tech">{j.tech.join(', ')}</p>}
                </div>
                <p className="period">{j.period}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="band featured" id="proyectos">
          <div className="featured-top">
            <div>
              <h2>{featured.name}</h2>
              <p className="lead">{featured.summary}</p>
              <p>{featured.detail}</p>
              <a className="button" href={featured.url}>Visitar Matchpoint</a>
            </div>
            <img src={featured.image} alt={featured.imageAlt} width="1440" height="750" loading="lazy" />
          </div>
          <ul>
            {featured.parts.map((part) => (
              <li key={part.name}>
                <h3>{part.name}</h3>
                <p>{part.detail}</p>
                <p className="tech">{part.tech.join(', ')}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="band vision">
          <div>
            <h2>{vision.name}</h2>
            <p className="lead">{vision.summary}</p>
            <p>{vision.detail}</p>
            <p className="tech">{vision.tech.join(', ')}</p>
          </div>
          <div className="shots">
            {vision.shots.map((s) => (
              <figure key={s.src}>
                <img src={s.src} alt={`Tennis Vision: ${s.caption.toLowerCase()}`} width="540" height="1200" loading="lazy" />
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
            <p className="tech">{vision.note}</p>
          </div>
        </section>

        <section className="band">
          <h2>Otro proyecto</h2>
          <ul className="rows">
            {projects.map((p) => (
              <li key={p.name}>
                <h3>{p.summary}</h3>
                <div>
                  <p>{p.detail}</p>
                  <p className="tech">{p.tech.join(', ')}</p>
                </div>
                <a href={p.url}>{p.name}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="band tools" id="tecnologias">
          <h2>Tecnologías</h2>
          <dl>
            {skills.map((s) => (
              <div key={s.area}>
                <dt>{s.area}</dt>
                {s.items.map((item) => <dd key={item}>{item}</dd>)}
              </div>
            ))}
          </dl>
        </section>

        <section className="band" id="formacion">
          <h2>Cursos</h2>
          <ul className="courses">
            {courses.map((c) => (
              <li key={c.name}>
                <h3>{c.name}</h3>
                <p>{c.school}, {c.year}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="band contact" id="contacto">
        <h2>Hablemos</h2>
        <p>Escríbeme por LinkedIn o mira el código en GitHub.</p>
        <div className="actions">
          <a className="button" href={profile.linkedin}>LinkedIn</a>
          <a className="button plain" href={profile.github}>GitHub</a>
        </div>
      </footer>
    </>
  )
}
