import { PROFILE } from './profile'

// What the Start menu lists. 'id' values come from tree.jsx.
export const START_PLACES = [
  { id: 'root', label: 'My Documents', icon: 'i-folder' },
  { id: 'resume', label: 'Resume', icon: 'i-file' },
  { id: 'projects', label: 'My Projects', icon: 'i-project' },
  { id: 'certs', label: 'Certificates', icon: 'i-cert' },
  { id: 'orgs', label: 'Student Orgs', icon: 'i-star' },
  { id: 'root/experience', label: 'Experience', icon: 'i-work' },
  { id: 'root/skills', label: 'Skills', icon: 'i-chip' },
  { id: 'root/contact', label: 'Contact', icon: 'i-mail' },
]

export const START_LINKS = [
  { href: PROFILE.linkedin, label: 'My LinkedIn', icon: 'i-linkedin' },
  { href: PROFILE.github, label: 'My GitHub', icon: 'i-github' },
]
