import { useInView } from 'framer-motion'
import { useEffect, type RefObject } from 'react'

/** Calls `onEnter` when the element crosses the middle band of the viewport. */
export function useActivateOnView(ref: RefObject<Element | null>, onEnter: () => void) {
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' })
  useEffect(() => {
    if (inView) onEnter()
  }, [inView, onEnter])
}
