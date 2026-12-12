import Item from '../../components/doc/Item'
import Tags from '../../components/doc/Tags'

export default function EcommercePage() {
  return (
    <>
      <Item first title="E-commerce Mobile App Prototype" meta="Design project · team of six" />
      <p>
        A complete mobile e-commerce prototype in Figma, focused on a clean interface, smooth navigation and consistent
        visual design. Core screens: splash, login and signup, home and product catalog, product details, shopping cart,
        checkout, order confirmation and user profile.
      </p>
      <Tags items={['Figma', 'UI/UX design', 'Prototyping']} />
    </>
  )
}
