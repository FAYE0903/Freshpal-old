import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

/** Phase 1 placeholder — static diet & meal planner setup (deep flow TBD). */
export default function PlannerPage() {
  return (
    <div className="page-container">
      <Link to="/" className="mb-4 inline-flex items-center gap-1 text-md-primary md-label-large">
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>
      <h1 className="md-headline-small mb-2 text-md-on-surface">Diet &amp; Meal Planner</h1>
      <p className="md-body-medium mb-6 text-md-on-surface-variant">
        Phase 1 · Configure household profiles, budget vs. nutrition preferences, and cooking
        duration. Full interactive setup coming in a later sprint.
      </p>
      <div className="md-surface-card p-4">
        <p className="md-body-medium text-md-on-surface-variant">
          Placeholder for static user setup form and mocked &quot;Generate AI Recipe&quot; action.
        </p>
      </div>
    </div>
  )
}
