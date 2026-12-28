import { Nav } from './Nav'
import { courses, experience, featured, profile, skills, vision } from './data/profile'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <section className="hero" id="inicio">
          <h1>
            <span><b>{profile.firstName}</b></span> <span><b>{profile.lastName}</b></span>
          </h1>
          <img className="portrait" src={profile.photo} alt="" width="800" height="668" />
          <div className="pitch">
            <p className="lead">{profile.headline}</p>
            {profile.intro.map((p) => <p key={p}>{p}</p>)}
            <div className="actions">
              <a className="button" href="#proyectos">Ver proyectos</a>
              <a className="button plain" href={profile.linkedin}>LinkedIn</a>
            </div>
          </div>
        </section>

        <section className="band experience" id="experiencia">
          <h2>Experiencia</h2>
          <ol>
            {experience.map((j) => (
              <li key={j.company} className="rise">
                <p className="soft">{j.period}</p>
                <h3>{j.company}</h3>
                <p className="role">{j.role}</p>
                <p>{j.summary}</p>
                <ul className="tags">{j.tech.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>

        <div id="proyectos">
          <section className="band featured">
            <div className="split">
              <h2>{featured.name}</h2>
              <div>
                <p className="lead">{featured.summary}</p>
                <p>{featured.detail}</p>
                <a className="button" href={featured.url}>Visitar usematchpoint.com</a>
              </div>
            </div>
            <a className="stage" href={featured.url} tabIndex={-1} aria-hidden="true">
              <img src={featured.image} alt="" width="1440" height="750" loading="lazy" />
            </a>
            <ul className="parts">
              {featured.parts.map((part) => (
                <li key={part.name} className="rise">
                  <h3>{part.name}</h3>
                  <p>{part.detail}</p>
                </li>
              ))}
            </ul>
            <div className="screens">
              {featured.shots.map((s) => (
                <figure key={s.src}>
                  <img src={s.src} alt={`App de Matchpoint: ${s.caption.toLowerCase()}`} width="640" height="1391" loading="lazy" />
                  <figcaption>{s.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="vision">
            <div className="pin band">
              <div>
                <h2>{vision.name}</h2>
                <p className="lead">{vision.summary}</p>
                <p>{vision.detail}</p>
                <ul className="tags">{vision.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                <p className="soft note">{vision.note}</p>
              </div>
              <div className="phone">
                {vision.shots.map((s) => (
                  <figure key={s.src}>
                    <img src={s.src} alt={`Tennis Vision: ${s.caption.toLowerCase()}`} width="540" height="1200" loading="lazy" />
                    <figcaption>{s.caption}</figcaption>
                  </figure>
                ))}
                <span className="scan" />
              </div>
            </div>
          </section>
        </div>

        <section className="band tools" id="tecnologias">
          <h2>Tecnologías</h2>
          <dl>
            {skills.map((s) => (
              <div key={s.area} className="rise">
                <dt>{s.area}</dt>
                <dd>{s.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="band courses">
          <h2>Cursos</h2>
          <ul>
            {courses.map((c) => (
              <li key={c.name}>
                <span>{c.name}</span>
                <span className="soft">{c.school}, {c.year}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="band contact" id="contacto">
        <h2>Hablemos</h2>
        <div className="big-links">
          <a href={profile.linkedin}><span>LinkedIn</span></a>
          <a href={profile.github}><span>GitHub</span></a>
        </div>
        <p className="soft">{profile.location}</p>
      </footer>
    </>
  )
}
