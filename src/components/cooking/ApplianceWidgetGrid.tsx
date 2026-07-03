import { ChefHat, Flame } from 'lucide-react'
import { formatTimerDisplay } from '../../data/cookingSessions'
import type { SmartAppliance } from '../../types/cooking'

interface ApplianceWidgetGridProps {
  appliances: SmartAppliance[]
}

function applianceIcon(icon: SmartAppliance['icon']) {
  switch (icon) {
    case 'steamer':
      return <Flame size={24} aria-hidden />
    default:
      return <ChefHat size={24} aria-hidden />
  }
}

/** M3 ElevatedCard appliance widget matrix for parallel device timers. */
export default function ApplianceWidgetGrid({ appliances }: ApplianceWidgetGridProps) {
  return (
    <section className="cooking-appliance-grid" aria-label="Connected appliances">
      <h2 className="md-title-small mb-3 text-cooking-on-surface-variant">Multi-Appliance Dashboard</h2>
      <div className="grid grid-cols-2 gap-3">
        {appliances.map((device) => {
          const elapsed = device.totalSeconds - device.remainingSeconds
          const progress =
            device.totalSeconds > 0 ? device.remainingSeconds / device.totalSeconds : 0

          return (
            <article key={device.id} className="md-elevated-card cooking-appliance-card">
              <div className="cooking-appliance-card__icon">{applianceIcon(device.icon)}</div>
              <h3 className="md-label-large text-cooking-on-surface">{device.name}</h3>
              <p className="cooking-headline-large text-cooking-primary">
                {device.status === 'done' ? 'Done' : formatTimerDisplay(device.remainingSeconds)}
              </p>
              <p className="md-body-small text-cooking-on-surface-variant">
                {device.status === 'done'
                  ? 'Cycle complete'
                  : `${formatTimerDisplay(elapsed)} elapsed`}
              </p>
              <div
                className="cooking-linear-progress cooking-linear-progress--compact mt-2"
                role="progressbar"
                aria-valuenow={Math.round(progress * 100)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${device.name} remaining time`}
              >
                <div
                  className="cooking-linear-progress__bar cooking-linear-progress__bar--secondary"
                  style={{ transform: `scaleX(${progress})` }}
                />
              </div>
              <span
                className={[
                  'cooking-appliance-card__status md-label-medium',
                  device.status === 'running' ? 'cooking-appliance-card__status--active' : '',
                ].join(' ')}
              >
                {device.status === 'running' ? 'Running' : device.status === 'done' ? 'Complete' : 'Idle'}
              </span>
            </article>
          )
        })}
      </div>
    </section>
  )
}
