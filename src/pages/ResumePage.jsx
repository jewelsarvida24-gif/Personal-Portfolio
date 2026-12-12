import ProfileCard from '../components/doc/ProfileCard'
import Item from '../components/doc/Item'
import { PROFILE } from '../data/profile'

export default function ResumePage() {
  return (
    <>
      <ProfileCard>
        <p>
          <b>{PROFILE.name}</b>
          <br />
          {PROFILE.location}
        </p>
        <p>
          {PROFILE.emailPersonal}
          <br />
          {PROFILE.linkedinLabel}
          <br />
          {PROFILE.githubLabel}
        </p>
      </ProfileCard>

      <h2>Technical skills</h2>
      <ul>
        <li>Programming: Python, C, C++, SQL (PostgreSQL)</li>
        <li>Data analytics and visualization: Power BI, data cleaning, dashboard design, Excel</li>
        <li>Web development: Next.js, TypeScript, Supabase</li>
        <li>Design and tools: Figma, draw.io, Jira</li>
        <li>Networking: Cisco (Fundamentals of Networking)</li>
      </ul>

      <h2>Projects</h2>
      <Item title="RentSpotPh: Equipment Booking and Rental Platform (Capstone)" meta="Backend developer, SQL, APIs">
        <ul>
          <li>Built a web platform with a 6-member team, with role-based access for Admin, SysAdmin, Renter and Guest users.</li>
          <li>Helped design a 7-table relational database and revised data flow diagrams based on adviser feedback.</li>
          <li>Planned a 62-story, 7-sprint roadmap in Jira and followed a structured Git branching workflow.</li>
        </ul>
      </Item>
      <Item title="ATM Simulation Using ADT List" meta="C++, ADT List, OOP, file handling, flash drive I/O">
        <ul>
          <li>Two-module ATM simulation: account registration and transactions (withdraw, deposit, inquiry, transfer, PIN change).</li>
          <li>Simulated the ATM card with a flash drive and encrypted PIN verification.</li>
          <li>Worked with a 4-person team over 4 weeks and presented a recorded demo.</li>
        </ul>
      </Item>
      <Item title="E-commerce Mobile App Prototype" meta="Figma, UI/UX design, prototyping">
        <ul>
          <li>Designed a complete prototype with a 6-member team, from splash screen to order confirmation and user profile.</li>
        </ul>
      </Item>

      <h2>Certifications and leadership</h2>
      <ul>
        <li>IgniteX Bootcamp on Venture Idea Development, Wadhwani Foundation (2026)</li>
        <li>Certified Associate Data Engineer, DataCamp (2026)</li>
        <li>College of Science Student Council, Logistics Committee (2023 to 2025)</li>
        <li>Compass, Events and Logistics Head (2024 to 2025)</li>
        <li>Google Developer Group, Operations Support and Department Relationship Lead (2024 to 2025)</li>
      </ul>

      <h2>Work experience</h2>
      <Item title="Special Program for Employment of Students (SPES)" meta="2023 to 2024 · City Government, Cavite">
        <ul>
          <li>Learned the fundamentals of computer hardware and software through technical training.</li>
          <li>Handled office paperwork, filed documents and supported administrative tasks.</li>
        </ul>
      </Item>

      <h2>Education</h2>
      <Item
        title="Bachelor of Science in Information Systems"
        meta="Technological University of the Philippines · August 2023 to August 2027"
      />
    </>
  )
}
