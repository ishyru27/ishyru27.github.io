import { useContent } from './preferences'

export function Contact() {
  const { profile, ui } = useContent()
  return (
    <footer className="band contact" id="contacto">
      <h2>{ui.contact}</h2>
      <div className="big-links">
        <a href={profile.linkedin}><span>LinkedIn</span></a>
      </div>
      <p className="soft">{profile.location}</p>
    </footer>
  )
}
