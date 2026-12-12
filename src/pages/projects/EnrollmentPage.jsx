import Item from '../../components/doc/Item'
import Tags from '../../components/doc/Tags'

export default function EnrollmentPage() {
  return (
    <>
      <Item first title="Philippine School Enrollment Dashboard" meta="Data project · school years 2010 to 2020" />
      <p>A Power BI dashboard on Philippine school enrollment, with a written analysis of the trends it shows.</p>
      <Tags items={['Power BI', 'Data visualization']} />
    </>
  )
}
