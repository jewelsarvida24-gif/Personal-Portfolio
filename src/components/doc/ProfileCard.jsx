import { img } from '../../utils/asset'

// Portrait on the left, text on the right. Used by the About Me and Resume pages.
export default function ProfileCard({ children }) {
  return (
    <div className="about">
      <img className="sunken" src={img('jewel.jpg')} alt="Portrait of Jewel Sarvida" />
      <div>{children}</div>
    </div>
  )
}
