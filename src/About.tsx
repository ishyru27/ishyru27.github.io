import { Contact } from './Contact'
import { Nav } from './Nav'
import { about } from './data/profile'

export function About() {
  return (
    <>
      <Nav page="sobre-mi" />
      <main className="about" id="sobre-mi">
        <header className="band">
          <h1>{about.title}</h1>
          <p className="lead">{about.lead}</p>
        </header>
        <img src={about.image} alt="Luis por pegarle a la pelota en una cancha de polvo de ladrillo, de noche" width="1290" height="556" />
        <div className="band story">
          {about.story.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <div>{s.text.map((p) => <p key={p}>{p}</p>)}</div>
            </section>
          ))}
          <section>
            <h2>{about.hobbiesTitle}</h2>
            <ul>
              {about.hobbies.map((h) => (
                <li key={h.name}>
                  <h3>{h.name}</h3>
                  <p>{h.text}</p>
                </li>
              ))}
            </ul>
          </section>
          <div className="actions">
            <a className="button" href="/#experiencia">Ver mi experiencia</a>
            <a className="button plain" href="/#proyectos">Ver proyectos</a>
          </div>
        </div>
      </main>
      <Contact />
    </>
  )
}
