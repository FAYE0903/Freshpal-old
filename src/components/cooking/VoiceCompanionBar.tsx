import { useState } from 'react'
import { Megaphone, Mic, MicOff, Users } from 'lucide-react'
import type { VoiceCommandResult } from '../../types/cooking'

const MOCK_VOICE_COMMANDS: VoiceCommandResult[] = [
  {
    transcript: 'Pal, turn off the range hood in 5 minutes',
    response: 'Range hood will turn off in 5 minutes.',
  },
  {
    transcript: 'Pal, turn off the stove burner',
    response: 'Stove burner turned off.',
  },
  {
    transcript: 'Pal, lower heat to medium',
    response: 'Heat adjusted to medium.',
  },
]

interface VoiceCompanionBarProps {
  onCompanionCall: () => void
  companionSent: boolean
}

/** Voice listener + Call Companion controls for hands-busy kitchen use. */
export default function VoiceCompanionBar({ onCompanionCall, companionSent }: VoiceCompanionBarProps) {
  const [listening, setListening] = useState(false)
  const [lastCommand, setLastCommand] = useState<VoiceCommandResult | null>(null)
  const [commandIndex, setCommandIndex] = useState(0)

  function handleMicTap() {
    if (listening) {
      setListening(false)
      return
    }

    setListening(true)
    window.setTimeout(() => {
      const result = MOCK_VOICE_COMMANDS[commandIndex % MOCK_VOICE_COMMANDS.length]
      setLastCommand(result)
      setCommandIndex((i) => i + 1)
      setListening(false)
    }, 1500)
  }

  return (
    <section className="cooking-voice-bar" aria-label="Voice and companion controls">
      <button
        type="button"
        className="cooking-voice-bar__companion"
        onClick={onCompanionCall}
        disabled={companionSent}
        aria-label="Call companion Subha for kitchen help"
      >
        <Users size={24} aria-hidden />
        <span className="md-label-large">
          {companionSent
            ? 'Broadcast sent to Subha'
            : 'Call Companion'}
        </span>
        {!companionSent && <Megaphone size={20} className="ml-auto opacity-70" aria-hidden />}
      </button>

      <button
        type="button"
        className={[
          'cooking-voice-bar__mic',
          listening ? 'cooking-voice-bar__mic--active' : '',
        ].join(' ')}
        onClick={handleMicTap}
        aria-label={listening ? 'Stop listening' : 'Start hands-free voice command'}
        aria-pressed={listening}
      >
        {listening ? <MicOff size={32} aria-hidden /> : <Mic size={32} aria-hidden />}
        <span className="md-label-medium">{listening ? 'Listening…' : 'Voice'}</span>
      </button>

      {companionSent && (
        <p className="cooking-voice-bar__feedback md-body-medium" role="status">
          Hey Pal, broadcast to Subha to chop the spring onions.
        </p>
      )}

      {lastCommand && (
        <div className="cooking-voice-bar__feedback" role="status" aria-live="polite">
          <p className="md-body-small text-cooking-on-surface-variant">
            &ldquo;{lastCommand.transcript}&rdquo;
          </p>
          <p className="md-label-large text-cooking-primary">{lastCommand.response}</p>
        </div>
      )}
    </section>
  )
}
