import { iconOf } from '../../data/tree'
import ViewHeader from './ViewHeader'

export default function PageView({ node }) {
  const Page = node.page
  return (
    <>
      <ViewHeader icon={iconOf(node)} title={node.name} />
      <div className="doc">
        <Page />
      </div>
    </>
  )
}
