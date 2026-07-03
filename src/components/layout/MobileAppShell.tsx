import type { ReactNode } from 'react'
import StatusBar from './StatusBar'

interface MobileAppShellProps {
  children: ReactNode
  footer?: ReactNode
  showStatusBar?: boolean
}

export default function MobileAppShell({
  children,
  footer,
  showStatusBar = true,
}: MobileAppShellProps) {
  return (
    <div className="app-stage">
      <div className="app-device">
        {showStatusBar && <StatusBar />}
        <main className="app-main">{children}</main>
        <div id="app-modal-root" />
        {footer}
        <div className="home-indicator" aria-hidden />
      </div>
    </div>
  )
}
