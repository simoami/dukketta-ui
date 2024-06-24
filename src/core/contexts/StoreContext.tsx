import React, { useState, useEffect, useContext, PropsWithChildren, FC } from 'react'
import PropTypes from 'prop-types'
import { reaction } from 'mobx'
import { observer } from 'mobx-react'

export const StoreContext = React.createContext<Record<string, any>>({})

export const useStoreContext = () => useContext(StoreContext)

export const StoreProvider: FC<PropsWithChildren> = ({ children, ...stores }) => {
  return <StoreContext.Provider value={stores}>{children}</StoreContext.Provider>
}

StoreProvider.propTypes = {
  children: PropTypes.element.isRequired,
}

export function useStore(mapActions: string | ((store: any) => object)) {
  const globalStore = useStoreContext()
  let store
  if (typeof mapActions === 'string') {
    store = globalStore[mapActions]
  } else {
    store = mapActions(globalStore)
  }
  const name = typeof store === 'string' ? store : store.constructor.name
  if (typeof store === 'undefined') {
    throw new Error(
      `Store '${name}' is not available! Make sure it is passed on to the Store Provider`,
    )
  }
  return observer(store)
}

export const useObservable = (fn: () => any, deps = []) => {
  const [value, setValue] = useState(fn)
  useEffect(() => {
    setValue(fn())
    reaction(fn, (v) => setValue(v))
  }, [fn])
  return value
}
