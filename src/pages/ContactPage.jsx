import CopyButton from '../components/doc/CopyButton'
import { PROFILE } from '../data/profile'

function EmailRow({ address }) {
  return (
    <div className="row">
      <a href={`mailto:${address}`}>{address}</a>
      <CopyButton text={address} />
    </div>
  )
}

export default function ContactPage() {
  return (
    <>
      <h2>Get in touch</h2>
      <EmailRow address={PROFILE.emailPersonal} />
      <EmailRow address={PROFILE.emailSchool} />
      <hr />
      <div className="row">
        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
          {PROFILE.githubLabel}
        </a>
      </div>
      <div className="row">
        <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
          {PROFILE.linkedinLabel}
        </a>
      </div>
      <p>{PROFILE.location}</p>
    </>
  )
}
