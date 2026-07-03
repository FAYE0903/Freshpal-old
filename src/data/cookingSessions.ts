import type { CookingSession } from '../types/cooking'

/** Phase 5 cooking session definitions — English steps with embedded auto-timers. */
const SESSIONS: Record<string, CookingSession> = {
  'r-beef-broccoli': {
    recipeId: 'r-beef-broccoli',
    recipeName: 'Beef & Broccoli Stir-Fry',
    steps: [
      {
        text: 'Slice beef into thin strips. Marinate with soy sauce — auto timer started.',
        timerSeconds: 30,
      },
      {
        text: 'Cut broccoli into small florets. Blanch in boiling water.',
        timerSeconds: 30,
      },
      {
        text: 'Sear the beef on high heat until browned on all sides.',
        timerSeconds: 45,
        triggerVisionWarning: true,
      },
      {
        text: 'Add broccoli and stir-fry on medium heat until tender-crisp.',
        timerSeconds: 40,
      },
      {
        text: 'Season with soy sauce, toss well, and serve immediately.',
        timerSeconds: 15,
      },
    ],
    appliances: [
      {
        id: 'rice-cooker',
        name: 'Rice Cooker',
        icon: 'rice-cooker',
        totalSeconds: 900,
        remainingSeconds: 600,
        status: 'running',
      },
      {
        id: 'steamer',
        name: 'Steamer',
        icon: 'steamer',
        totalSeconds: 480,
        remainingSeconds: 300,
        status: 'running',
      },
    ],
  },
  r2: {
    recipeId: 'r2',
    recipeName: 'Broccoli Chicken Stir-Fry',
    steps: [
      {
        text: 'Blanch broccoli florets in boiling water for 2 minutes, then drain.',
        timerSeconds: 120,
      },
      {
        text: 'Marinate chicken strips in soy sauce for 10 minutes.',
        timerSeconds: 600,
      },
      {
        text: 'Sear chicken on high heat for 4 minutes until golden.',
        timerSeconds: 240,
        triggerVisionWarning: true,
      },
      {
        text: 'Add broccoli and stir-fry on medium for 3 minutes.',
        timerSeconds: 180,
      },
      {
        text: 'Season, toss, and plate while hot.',
        timerSeconds: 45,
      },
    ],
    appliances: [
      {
        id: 'rice-cooker',
        name: 'Rice Cooker',
        icon: 'rice-cooker',
        totalSeconds: 720,
        remainingSeconds: 480,
        status: 'running',
      },
      {
        id: 'steamer',
        name: 'Steamer',
        icon: 'steamer',
        totalSeconds: 360,
        remainingSeconds: 240,
        status: 'running',
      },
    ],
  },
}

const DEFAULT_SESSION = SESSIONS['r-beef-broccoli']

export function getCookingSession(recipeId: string): CookingSession {
  return SESSIONS[recipeId] ?? { ...DEFAULT_SESSION, recipeId }
}

export function formatTimerDisplay(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}
