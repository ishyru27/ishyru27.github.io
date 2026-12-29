import { profile } from './data/profile'

export function Contact() {
  return (
    <footer className="band contact" id="contacto">
      <h2>Hablemos</h2>
      <div className="big-links">
        <a href={profile.linkedin}><span>LinkedIn</span></a>
      </div>
      <p className="soft">{profile.location}</p>
    </footer>
  )
}
