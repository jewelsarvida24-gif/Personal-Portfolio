import { img } from '../../utils/asset'

// File Edit View... is decoration, like a real explorer window. The small photo sits on the right.
export default function MenuBar() {
  return (
    <div className="menubar" aria-hidden="true">
      <span><u>F</u>ile</span>
      <span><u>E</u>dit</span>
      <span><u>V</u>iew</span>
      <span>F<u>a</u>vorites</span>
      <span><u>T</u>ools</span>
      <span><u>H</u>elp</span>
      <img src={img('avatar.jpg')} alt="" />
    </div>
  )
}
