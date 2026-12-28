/** Reelwright's mark: the three cuts it makes, as frames on one center. From brand/dist/svg/mark.svg. */
export const Mark = ({ size = 24, className = 'rw-mark' }) => (
  <svg className={className} viewBox="24 24 208 208" width={size} height={size} aria-hidden="true">
    <path
      className="rw-mark-frames"
      d="M79.5,24h97c5.52,0 10,4.48 10,10l0,35.5h35.5c5.52,0 10,4.48 10,10v97c0,5.52 -4.48,10 -10,10l-35.5,0v35.5c0,5.52 -4.48,10 -10,10h-97c-5.52,0 -10,-4.48 -10,-10l0,-35.5h-35.5c-5.52,0 -10,-4.48 -10,-10v-97c0,-5.52 4.48,-10 10,-10l35.5,0v-35.5c0,-5.52 4.48,-10 10,-10zM85.5,216h85v-29.5l-85,0zM170.5,40h-85v29.5l85,0zM40,170.5h29.5l0,-85h-29.5zM216,170.5v-85h-29.5l0,85zM170.5,170.5l0,-85l-85,0l0,85z"
    />
    <path
      className="rw-mark-square"
      d="M63.5,53.5h129c5.52,0 10,4.48 10,10v129c0,5.52 -4.48,10 -10,10h-129c-5.52,0 -10,-4.48 -10,-10v-129c0,-5.52 4.48,-10 10,-10zM69.5,186.5h117v-117h-117z"
    />
  </svg>
)
