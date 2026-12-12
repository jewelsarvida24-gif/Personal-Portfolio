// The whole site is this tree of folders, pages and images.
//   folder: { type: 'folder', name, intro, children: [...] }
//   page:   { type: 'page',   name, icon, page: ComponentFromPagesFolder }
//   image:  { type: 'image',  name, src, alt, caption }
//   link:   { type: 'link',   name, href }
// Give a node an `id` only if a desktop icon opens it directly.
import { img } from '../utils/asset'

import AboutPage from '../pages/AboutPage'
import ResumePage from '../pages/ResumePage'
import ExperiencePage from '../pages/ExperiencePage'
import SkillsPage from '../pages/SkillsPage'
import ContactPage from '../pages/ContactPage'
import CsscPage from '../pages/CsscPage'
import RentSpotPage from '../pages/projects/RentSpotPage'
import EnrollmentPage from '../pages/projects/EnrollmentPage'
import EcommercePage from '../pages/projects/EcommercePage'
import AtmPage from '../pages/projects/AtmPage'

const raw = {
  id: 'root',
  type: 'folder',
  name: 'My Documents',
  intro:
    "This folder contains everything I want to show off. Explore my projects, my certificates and the student organizations I've helped run.",
  children: [
    { type: 'page', name: 'About Me', icon: 'i-person', page: AboutPage },
    { id: 'resume', type: 'page', name: 'Resume', icon: 'i-file', page: ResumePage },
    {
      id: 'projects',
      type: 'folder',
      name: 'My Projects',
      icon: 'i-project',
      intro: 'School and team projects. Open a file to read the details.',
      children: [
        { type: 'page', name: 'RentSpotPH', icon: 'i-project', page: RentSpotPage },
        { type: 'page', name: 'Enrollment Dashboard', icon: 'i-chip', page: EnrollmentPage },
        { type: 'page', name: 'E-commerce App', icon: 'i-project', page: EcommercePage },
        { type: 'page', name: 'ATM Simulation', icon: 'i-chip', page: AtmPage },
      ],
    },
    {
      id: 'certs',
      type: 'folder',
      name: 'Certificates',
      icon: 'i-cert',
      intro: 'Certifications and certificates of completion. Open one to see the full certificate.',
      children: [
        {
          type: 'image',
          name: 'Associate Data Engineer.jpg',
          icon: 'i-cert',
          src: img('cert-associate-data-engineer.jpg'),
          alt: 'DataCamp Associate Data Engineer certificate for Jewel Sarvida',
          caption: 'DataCamp Associate Data Engineer certification. Certified on August 11, 2026.',
        },
        {
          type: 'image',
          name: 'Associate Data Engineer in SQL.jpg',
          icon: 'i-cert',
          src: img('cert-ade-sql.jpg'),
          alt: 'DataCamp statement of accomplishment for Associate Data Engineer in SQL',
          caption: 'DataCamp Associate Data Engineer in SQL track. 28 hours, completed July 18, 2026.',
        },
        {
          type: 'image',
          name: 'IgniteX Bootcamp.jpg',
          icon: 'i-cert',
          src: img('cert-ignitex.jpg'),
          alt: 'Wadhwani Foundation certificate of content completion for Ignite Philippines',
          caption:
            'Wadhwani Foundation, Ignite Philippines (IgniteX bootcamp on venture idea development). Certificate of content completion, January 4, 2026. 42 hours of coursework.',
        },
      ],
    },
    {
      id: 'orgs',
      type: 'folder',
      name: 'Student Orgs',
      icon: 'i-star',
      intro: 'Leadership roles in student organizations at TUP Manila, A.Y. 2023 to 2025.',
      children: [
        {
          type: 'folder',
          name: 'GDG on Campus',
          intro:
            'Operations Support and Department Relationship Lead, A.Y. 2024-2025. Google Developer Groups on Campus, Technological University of the Philippines - Manila.',
          children: [
            {
              type: 'image',
              name: 'GDG ID.jpg',
              src: img('gdg-id.jpg'),
              alt: 'Google Developer Student Clubs TUP Manila ID card for Jewel Sarvida, Operation Support, A.Y. 2024-2025',
              caption: 'My Operation Support ID, A.Y. 2024-2025.',
            },
            {
              type: 'image',
              name: 'In4 Session 1.jpg',
              src: img('in4-recap-1.jpg'),
              alt: 'Group of students posing at the In4 Session event',
              caption: 'In4 Session: Legacy Beyond Technologies, event recap by Google Developer Groups on Campus TUP-Manila.',
            },
            {
              type: 'image',
              name: 'In4 Session 2.jpg',
              src: img('in4-recap-2.jpg'),
              alt: 'Large group photo of attendees at the In4 Session event',
              caption: 'In4 Session recap: the full room of attendees.',
            },
          ],
        },
        {
          type: 'folder',
          name: 'Compass',
          intro:
            "Head of Events and Logistics, A.Y. 2024-2025. Computer Students' Association (Compass), Technological University of the Philippines - Manila.",
          children: [
            {
              type: 'image',
              name: 'Executive ID.jpg',
              src: img('exec-id.jpg'),
              alt: "Computer Students' Association executive ID card for Jewel Sarvida, Head of Events and Logistics, A.Y. 2024-2025",
              caption: 'My executive ID as Head of Events and Logistics, A.Y. 2024-2025.',
            },
            {
              type: 'image',
              name: 'Compass Hall.jpg',
              src: img('compass-hall.jpg'),
              alt: 'Large group photo of students in a hall at a Compass event',
              caption: 'Group photo from a Compass event.',
            },
            {
              type: 'image',
              name: 'Compass Photobooth.jpg',
              src: img('compass-booth.jpg'),
              alt: 'Compass team posing at the photobooth',
              caption: 'The Compass team at the event photobooth.',
            },
          ],
        },
        { type: 'page', name: 'CS Student Council', icon: 'i-file', page: CsscPage },
      ],
    },
    { type: 'page', name: 'Experience', icon: 'i-work', page: ExperiencePage },
    { type: 'page', name: 'Skills', icon: 'i-chip', page: SkillsPage },
    { type: 'page', name: 'Contact', icon: 'i-mail', page: ContactPage },
  ],
}

// ---- helpers (no need to edit below) ----
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const byId = {}

function link(node, parent) {
  node.parent = parent
  node.id = node.id || `${parent.id}/${slug(node.name)}`
  byId[node.id] = node
  ;(node.children || []).forEach((child) => link(child, node))
}
link(raw, null)

export const ROOT = raw

export function chain(node) {
  const list = []
  for (let n = node; n; n = n.parent) list.unshift(n)
  return list
}

export function pathOf(node) {
  const names = chain(node).slice(1).map((n) => n.name)
  return 'C:\\PORTFOLIO\\JEWEL\\' + names.join('\\')
}

export function iconOf(node) {
  if (node.icon) return node.icon
  if (node.type === 'folder') return 'i-folder'
  if (node.type === 'image') return 'i-image'
  if (node.type === 'link') return 'i-link'
  return 'i-file'
}
