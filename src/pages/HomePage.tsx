import { Link } from 'react-router-dom'
import { ChefHat, Leaf } from 'lucide-react'
import { useApp } from '../context/AppContext'
import FridgeStatusBar from '../components/dashboard/FridgeStatusBar'
import PhaseEntryGrid from '../components/dashboard/PhaseEntryGrid'

/** M3 dashboard hub — Phase 3 status, primary cooking CTA, and Phase 1/2/6 entry grid. */
export default function HomePage() {
  const { profile } = useApp()

  return (
    <div className="page-container">
      <header className="mb-4 flex items-center justify-between">
        <div>
          <p className="md-body-small text-md-on-surface-variant">Welcome back</p>
          <h1 className="md-headline-small text-md-on-surface">
            {profile.householdSize}-person household
          </h1>
        </div>
        <div
          className="flex h-10 w-10 items-center justify-center rounded-full bg-md-primary-container"
          aria-hidden
        >
          <Leaf className="text-md-on-primary-container" size={20} />
        </div>
      </header>

      <div className="mb-6">
        <FridgeStatusBar />
      </div>

      <section className="mb-8" aria-label="Primary action">
        <Link to="/cooking/r-beef-broccoli" className="md-filled-button md-filled-button--large block w-full">
          <ChefHat size={22} strokeWidth={2} aria-hidden />
          Start Cooking Today
        </Link>
        <p className="mt-2 text-center md-body-small text-md-on-surface-variant">
          Phase 4 &amp; 5 · Recipe confirmation and live cooking mode
        </p>
      </section>

      <PhaseEntryGrid />
    </div>
  )
}
