import React, { useContext } from 'react'

/**
 * @ignore - internal. not to be consumed directly
 */
const TreeViewContext = React.createContext({})

if (process.env.NODE_ENV !== 'production') {
  TreeViewContext.displayName = 'TreeViewContext'
}

export default TreeViewContext

export const useTreeViewContext = () => {
  const context = useContext(TreeViewContext)
  if (!context) throw new Error('Missing TreeViewContext.Provider.')
  return context
}
