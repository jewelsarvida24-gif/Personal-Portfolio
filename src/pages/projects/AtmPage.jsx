import Item from '../../components/doc/Item'
import Tags from '../../components/doc/Tags'

export default function AtmPage() {
  return (
    <>
      <Item first title="ATM Simulation" meta="Coursework · team of four" />
      <p>
        A two-module ATM simulation: account registration, and transactions (withdraw, deposit, inquiry, transfer and PIN
        change). A flash drive stands in for the ATM card and holds an encrypted PIN that is checked against saved
        records. We built it in 4 weeks and presented a recorded demo.
      </p>
      <Tags items={['C++', 'ADT List', 'OOP', 'Parallel arrays', 'File handling', 'Flash drive I/O']} />
    </>
  )
}
