export interface CookingStep {
  text: string
  /** Auto-started inline countdown duration in seconds (0 = no timer). */
  timerSeconds: number
  /** Simulate AI vision heat spike during this step. */
  triggerVisionWarning?: boolean
}

export interface SmartAppliance {
  id: string
  name: string
  icon: 'rice-cooker' | 'steamer' | 'oven'
  totalSeconds: number
  remainingSeconds: number
  status: 'idle' | 'running' | 'done'
}

export interface CookingSession {
  recipeId: string
  recipeName: string
  steps: CookingStep[]
  appliances: SmartAppliance[]
}

export type VoiceCommandResult = {
  transcript: string
  response: string
}
