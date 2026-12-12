import Item from '../components/doc/Item'

export default function ExperiencePage() {
  return (
    <>
      <h2>Work</h2>
      <Item title="SPES Student Worker" meta="2023 to 2024 · Cavite City Government">
        <p>
          Learned the fundamentals of computer hardware and software, and handled office paperwork, filing and
          administrative tasks.
        </p>
      </Item>

      <h2>Leadership</h2>
      <Item title="Head of Events and Logistics" meta="2024 to 2025 · Computer Students' Association (Compass)" />
      <Item
        title="Operations Support and Department Relationship Lead"
        meta="2024 to 2025 · Google Developer Groups on Campus"
      />
      <Item title="Logistics Committee" meta="2023 to 2025 · College of Science Student Council" />

      <h2>Education</h2>
      <Item
        title="BS Information Systems"
        meta="August 2023 to August 2027 · Technological University of the Philippines, Manila"
      />
    </>
  )
}
