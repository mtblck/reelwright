const PlayIcon = ({ playing }) =>
  playing ? (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" />
    </svg>
  ) : (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
    </svg>
  )
const SoundIcon = ({ on }) => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M2 6h3l4-3v10l-4-3H2z" fill="currentColor" />
    {on ? (
      <path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6 6 0 0 1 0 9" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    ) : (
      <path d="M11 6l4 4M15 6l-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    )}
  </svg>
)

const CaptionsIcon = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path
      d="M1.7 3.2h12.6v9.6H1.7zM7 6.7a1.7 1.7 0 1 0 0 2.6M12 6.7a1.7 1.7 0 1 0 0 2.6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

/** Play, sound and captions, over the bottom of the reel. */
export function Controls({ playing, muted, captions, onToggle, onSound, onCaptions, className = '' }) {
  return (
    <div className={`rw-controls ${className}`}>
      <button type="button" onClick={onToggle} aria-label={playing ? 'Pause the video' : 'Play the video'}>
        <PlayIcon playing={playing} />
        <span aria-hidden="true">{playing ? 'Pause' : 'Play'}</span>
      </button>
      {/* Named by its visible words, so "click Mute" works for voice control; the
          label repeats them because phones hide the words and show the icon. */}
      <button type="button" onClick={onSound} data-on={!muted || undefined} aria-label={muted ? 'Sound on' : 'Mute'}>
        <SoundIcon on={!muted} />
        <span>{muted ? 'Sound on' : 'Mute'}</span>
      </button>
      <button type="button" onClick={onCaptions} data-on={captions || undefined} aria-pressed={captions} aria-label="Captions">
        <CaptionsIcon />
        <span>Captions</span>
      </button>
    </div>
  )
}
