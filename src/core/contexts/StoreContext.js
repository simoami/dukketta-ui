import React, { useState, useEffect, useContext } from 'react';
import PropTypes from 'prop-types';
import { reaction } from 'mobx';
import { observer } from 'mobx-react';
import * as stores from '../stores';

export const StoreContext = React.createContext({});

export const useStoreContext = () => useContext(StoreContext);

export const StoreProvider = ({ store, children }) => {
  const globalStore = store || stores; //observable(stores);
  return (
    <StoreContext.Provider value={globalStore}>
      {children}
    </StoreContext.Provider>
  )
};

StoreProvider.propTypes = {
  children: PropTypes.node.isRequired,
  store: PropTypes.object
};

export function useStore(mapActions) {
  const globalStore = useContext(StoreContext);
  let store;
  if (typeof mapActions === 'string') {
    store = globalStore[mapActions];
  } else {
    store = mapActions(globalStore);
  }
  if (typeof store === 'undefined')
    throw new Error(
      'Store \'' +
      store +
      '\' is not available! Make sure it is passed on to the Store Provider'
    )
  return observer(store);
}

export const useObservable = (fn, deps = []) => {
  const [value, setValue] = useState(fn);
  useEffect(() => {
    setValue(fn());
    reaction(fn, v => setValue(v));
  }, deps);
  return value;
};



