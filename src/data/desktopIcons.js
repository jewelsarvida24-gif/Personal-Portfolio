import { PROFILE } from './profile'

// Icons on the desktop wallpaper.
// kind 'open' opens a folder or page by its id (see tree.jsx). kind 'link' opens a website.
export const DESKTOP_ICONS = [
  { kind: 'open', id: 'root', label: 'My Documents', icon: 'i-folder' },
  { kind: 'open', id: 'resume', label: 'Resume', icon: 'i-file' },
  { kind: 'open', id: 'projects', label: 'My Projects', icon: 'i-project' },
  { kind: 'open', id: 'certs', label: 'Certificates', icon: 'i-cert' },
  { kind: 'open', id: 'orgs', label: 'Student Orgs', icon: 'i-star' },
  { kind: 'link', href: PROFILE.linkedin, label: 'My LinkedIn', icon: 'i-linkedin' },
  { kind: 'link', href: PROFILE.github, label: 'My GitHub', icon: 'i-github' },
]
