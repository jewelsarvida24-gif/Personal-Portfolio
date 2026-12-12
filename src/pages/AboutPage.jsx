import ProfileCard from '../components/doc/ProfileCard'
import Facts from '../components/doc/Facts'
import { PROFILE } from '../data/profile'

export default function AboutPage() {
  return (
    <>
      <ProfileCard>
        <p>
          Hi, I'm Jewel. I'm a BS Information Systems student at the Technological University of the Philippines in
          Manila, graduating in August 2027.
        </p>
        <p>
          With my capstone team, WEBBERS Dev, I built RentSpotPH, a booking and rental system for a short-term rental
          business in Lipa, Batangas. Outside class I helped run student organizations: Head of Events and Logistics at
          the Computer Students' Association (Compass) and Operations Support at Google Developer Groups on Campus.
        </p>
        <p>I'm interested in youth development, social innovation and community-driven work.</p>
      </ProfileCard>
      <hr />
      <Facts
        rows={[
          ['Name', PROFILE.name],
          ['Based in', PROFILE.location],
          ['Studying', 'BS Information Systems, TUP Manila'],
          ['Section', 'BSIS 4A'],
          ['Team', 'WEBBERS Dev'],
          ['Graduating', 'August 2027'],
        ]}
      />
    </>
  )
}
