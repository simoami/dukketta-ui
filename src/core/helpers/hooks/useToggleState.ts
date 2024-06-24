import { useState, useCallback, Dispatch, SetStateAction } from 'react'

/**
 * Augments setState by adding a toggle function
 * @param {boolean} value Default state
 */
export const useToggleState = (
  value: boolean,
): [boolean, () => void, Dispatch<SetStateAction<boolean>>] => {
  const [on, setFn] = useState<boolean>(value)
  const toggleFn = useCallback(() => setFn(!on), [on])
  return [on, toggleFn, setFn]
}
