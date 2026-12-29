import { Contact } from './Contact'
import { Nav } from './Nav'
import { experience, featured, profile, skills, vision } from './data/profile'

export default function App() {
  return (
    <>
      <Nav page="inicio" />
      <main>
        <section className="hero" id="inicio">
          <h1>
            <span><b>{profile.firstName}</b></span> <span><b>{profile.lastName}</b></span>
          </h1>
          <img className="portrait" src={profile.photo} alt="Luis Carvajal en un estadio de tenis" width="980" height="1130" />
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
                {j.points && <ul className="points">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>}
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
            <div className="product">
              <div className="split">
                <h3>{featured.web.title}</h3>
                <p>{featured.web.text}</p>
              </div>
              <div className="panels">
                {featured.web.shots.map((s) => (
                  <figure key={s.src} className="rise">
                    <img src={s.src} alt={`Panel web de Matchpoint: ${s.name.toLowerCase()}`} width="1500" height="938" loading="lazy" />
                    <figcaption><strong>{s.name}</strong> {s.text}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <div className="product">
              <div className="split">
                <h3>{featured.app.title}</h3>
                <p>{featured.app.text}</p>
              </div>
              <div className="screens">
                {featured.app.shots.map((s) => (
                  <figure key={s.src}>
                    <img src={s.src} alt={`App móvil de Matchpoint: ${s.name.toLowerCase()}`} width="640" height="1391" loading="lazy" />
                    <figcaption><strong>{s.name}</strong> {s.text}</figcaption>
                  </figure>
                ))}
              </div>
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
      </main>

      <Contact />
    </>
  )
}
