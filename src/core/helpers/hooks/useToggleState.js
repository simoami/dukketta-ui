import { useState, useCallback } from 'react'

/**
 * Augments setState by adding a toggle function
 * @param {boolean} value Default state
 */
export const useToggleState = value => {
  const [on, setOn] = useState(value)
  const toggleOn = useCallback(() => setOn(!on), [on])
  return [on, toggleOn, setOn]
}
