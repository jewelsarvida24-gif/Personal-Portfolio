import Item from '../../components/doc/Item'
import Tags from '../../components/doc/Tags'

export default function RentSpotPage() {
  return (
    <>
      <Item
        first
        title="RentSpotPH (WEBBERS)"
        meta="Capstone 1 · BSIS 4A, TUP Manila · November 2026 · team of six"
      />

      <h2>The problem</h2>
      <p>
        RentSpotPH is a short-term rental business in Lipa, Batangas that rents cameras, smartphones and vehicles.
        Bookings came in through Facebook Messenger, availability lived in Google Calendar and transactions were typed
        into Google Sheets. That led to double-bookings, informal identity checks and no business reports.
      </p>

      <h2>What we built</h2>
      <p>A single web platform for inventory, booking and payment, identity verification, notifications and analytics.</p>
      <ul>
        <li>Guest browsing and renter accounts</li>
        <li>Date-conflict checking for bookings</li>
        <li>Electronic rental agreements</li>
        <li>ID and driver's license verification (KYC)</li>
        <li>Online payments and refunds</li>
        <li>Role-based admin access with multifactor authentication</li>
        <li>Analytics on revenue, demand and customer frequency</li>
      </ul>
      <Tags
        items={[
          'Next.js 14',
          'TypeScript',
          'Tailwind CSS',
          'Node.js',
          'Supabase (PostgreSQL)',
          'Didit',
          'PayMongo',
          'Resend',
          'Recharts',
          'Vercel',
        ]}
      />

      <h2>How it was tested</h2>
      <p>
        We worked with a hybrid Waterfall-Scrum method and evaluated the system with the ISO/IEC 25010 software quality
        model. Fourteen respondents rated it: nine renters (mean 4.64), three IT professionals (4.50) and two business
        owners (4.80), which indicates favorable acceptance.
      </p>
      <p>Their feedback: simplify cancellation, make the FAQ and booking status clearer, and add more unit details.</p>

      <h2>My part</h2>
      <p>
        Backend developer (SQL and APIs). I helped design the 7-table relational database, revised the data flow
        diagrams based on adviser feedback, and planned a 62-story, 7-sprint roadmap in Jira with a structured Git
        branching workflow.
      </p>
    </>
  )
}
