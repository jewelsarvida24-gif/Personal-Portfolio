import Tags from '../components/doc/Tags'

export default function SkillsPage() {
  return (
    <>
      <h2>Programming</h2>
      <Tags items={['Python', 'C', 'C++', 'SQL (PostgreSQL)']} />
      <h2>Data analytics and visualization</h2>
      <Tags items={['Power BI', 'Data cleaning', 'Dashboard design', 'Excel']} />
      <h2>Web development</h2>
      <Tags items={['Next.js', 'TypeScript', 'Supabase']} />
      <h2>Design and tools</h2>
      <Tags items={['Figma', 'draw.io', 'Jira']} />
      <h2>Networking</h2>
      <Tags items={['Cisco (Fundamentals of Networking)']} />
      <hr />
      <p>Interests: youth development, social innovation and community-driven work.</p>
    </>
  )
}
