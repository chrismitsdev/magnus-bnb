'use client'

import {useInView} from 'motion/react'
import {useRef} from 'react'
import {cn} from '@/src/lib/utils'

/**
 * A light that travels around the border of a card. It sits behind the card's
 * content: a soft gradient spot, covered except for a 1px edge. The parent
 * needs `relative isolate overflow-hidden p-px`.
 *
 * No mask, blur or box-shadow, and only CSS moves the spot: Safari on iPhone
 * couldn't redraw those on every frame and scrolling stuttered
 *
 * `overflow-anchor: none` keeps scroll anchoring from following the spot:
 * Safari scrolled the page along with it whenever the form changed
 */
function BorderTrail() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref)

  return (
    <div
      ref={ref}
      aria-hidden
      className='absolute inset-0 -z-10 pointer-events-none overflow-hidden rounded-[inherit] [overflow-anchor:none]'
    >
      <div
        className={cn(
          'absolute size-110 bg-[radial-gradient(closest-side,var(--color-accent)_45%,transparent)] [offset-path:rect(0_auto_auto_0_round_200px)] will-change-transform animate-border-trail motion-reduce:animate-none',
          !isInView && '[animation-play-state:paused]'
        )}
      />
      <div className='absolute inset-px rounded-[inherit] bg-[color-mix(in_srgb,var(--color-accent)_10%,var(--color-background))]' />
    </div>
  )
}

BorderTrail.displayName = 'BorderTrail'

export {BorderTrail}
