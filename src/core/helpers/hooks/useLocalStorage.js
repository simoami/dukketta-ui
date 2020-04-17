import { useState } from 'react'

/**
 * Sync state to local storage so that it persists through a page refresh. Usage is similar to useState
 * except we pass in a local storage key so that we can default to that value on page load
 * instead of the specified initial value.
 *
 * Example:
 *      // Similar to useState but first arg is key to the value in local storage.
 *      const [name, setName] = useLocalStorage('name', 'Bob');
 *
 * @param {String} key
 * @param {String} initialValue
 */
export const useLocalStorage = (key, initialValue, serialize = false) => {
  // State to store our value
  // Pass initial state function to useState so logic is only executed once
  const [storedValue, setStoredValue] = useState(() => {
    try {
      // Get from local storage by key
      let item = window.localStorage.getItem(key)
      if (serialize) {
        item = JSON.parse(item)
      }
      // Parse stored json or if none return initialValue
      return item || initialValue
    } catch (error) {
      // If error also return initialValue
      // console.log(error)
      return initialValue
    }
  })

  // Return a wrapped version of useState's setter function that ...
  // ... persists the new value to localStorage.
  const setValue = value => {
    try {
      // Allow value to be a function so we have same API as useState
      const valueToStore =
        value instanceof Function ? value(storedValue) : value
      // Save state
      setStoredValue(valueToStore)
      // Save to local storage
      window.localStorage.setItem(key, serialize ? JSON.stringify(valueToStore) : valueToStore)
    } catch (error) {
      // A more advanced implementation would handle the error case
      // console.log(error)
    }
  }

  return [storedValue, setValue]
}
