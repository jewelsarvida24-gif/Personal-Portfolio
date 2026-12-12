import DesktopIcons from './DesktopIcons'

// The cloud wallpaper. Windows and the login box are drawn on top of it as children.
export default function Desktop({ stageRef, onOpen, children }) {
  return (
    <main className="stage" ref={stageRef}>
      <DesktopIcons onOpen={onOpen} />
      {children}
    </main>
  )
}
