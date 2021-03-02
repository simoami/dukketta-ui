import React from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'
import { withStyles } from '@material-ui/core/styles'
import TreeViewContext from './TreeViewContext'
// import NodeExpandIcon from '@material-ui/icons/ExpandMore'
// import NodeCollapseIcon from '@material-ui/icons/ChevronRight'

export const styles = {
  /* Styles applied to the root element. */
  root: {
    padding: 0,
    margin: 0,
    listStyle: 'none',
  },
}

function arrayDiff(arr1, arr2) {
  if (arr1.length !== arr2.length) return true

  for (let i = 0; i < arr1.length; i += 1) {
    if (arr1[i] !== arr2[i]) return true
  }

  return false
}

const defaultExpandedDefault = []
const defaultSelectedDefault = []

const TreeView = React.forwardRef(function TreeView(props, ref) {
  const {
    children,
    classes,
    className,
    defaultCollapseIcon,
    defaultEndIcon,
    defaultExpanded = defaultExpandedDefault,
    defaultExpandIcon,
    defaultParentIcon,
    defaultSelected = defaultSelectedDefault,
    disableSelection = false,
    multiSelect = false,
    expanded: expandedProp,
    onNodeSelect,
    onNodeToggle,
    selected: selectedProp,
    ...other
  } = props
  const [tabbable, setTabbable] = React.useState(null)
  const [focusedNodeId, setFocusedNodeId] = React.useState(null)

  const nodeMap = React.useRef({})

  // const firstCharMap = React.useRef({})
  const visibleNodes = React.useRef([])

  // const [expanded, setExpandedState] = useControlled({
  //   controlled: expandedProp,
  //   default: defaultExpanded,
  //   name: 'TreeView',
  //   state: 'expanded',
  // });

  // const [selected, setSelectedState] = useControlled({
  //   controlled: selectedProp,
  //   default: defaultSelected,
  //   name: 'TreeView',
  //   state: 'selected',
  // });

  const [expanded, setExpandedState] = React.useState(defaultExpanded || [])
  const [selected, setSelectedState] = React.useState(defaultSelected || [])

  /*
   * Status Helpers
   */
  const isExpanded = React.useCallback(
    (id) => (Array.isArray(expanded) ? expanded.indexOf(id) !== -1 : false),
    [expanded],
  )

  const isSelected = React.useCallback(
    (id) => (Array.isArray(selected) ? selected.indexOf(id) !== -1 : selected === id),
    [selected],
  )

  const isTabbable = (id) => tabbable === id
  const isFocused = (id) => focusedNodeId === id

  /*
   * Node Helpers
   */

  const getNextNode = (id) => {
    const nodeIndex = visibleNodes.current.indexOf(id)
    if (nodeIndex !== -1 && nodeIndex + 1 < visibleNodes.current.length) {
      return visibleNodes.current[nodeIndex + 1]
    }
    return null
  }

  const getPreviousNode = (id) => {
    const nodeIndex = visibleNodes.current.indexOf(id)
    if (nodeIndex !== -1 && nodeIndex - 1 >= 0) {
      return visibleNodes.current[nodeIndex - 1]
    }
    return null
  }

  const getLastNode = () => visibleNodes.current[visibleNodes.current.length - 1]
  const getFirstNode = () => visibleNodes.current[0]
  const getParent = (id) => nodeMap.current[id].parent

  // const getNodesInRange = (a, b) => {
  //   const aIndex = visibleNodes.current.indexOf(a)
  //   const bIndex = visibleNodes.current.indexOf(b)
  //   const start = Math.min(aIndex, bIndex)
  //   const end = Math.max(aIndex, bIndex)
  //   return visibleNodes.current.slice(start, end + 1)
  // }

  /*
   * Focus Helpers
   */

  const focus = (id) => {
    if (id) {
      setTabbable(id)
      setFocusedNodeId(id)
    }
  }

  const focusNextNode = (id) => focus(getNextNode(id))
  const focusPreviousNode = (id) => focus(getPreviousNode(id))
  const focusFirstNode = () => focus(getFirstNode())
  const focusLastNode = () => focus(getLastNode())

  /*
   * Expansion Helpers
   */

  const toggleExpansion = (event, value = focusedNodeId) => {
    let newExpanded
    if (expanded.indexOf(value) !== -1) {
      newExpanded = expanded.filter((id) => id !== value)
      setTabbable((oldTabbable) => {
        const map = nodeMap.current[oldTabbable]
        if (oldTabbable && (map && map.parent ? map.parent.id : null) === value) {
          return value
        }
        return oldTabbable
      })
    } else {
      newExpanded = [value].concat(expanded)
    }

    if (onNodeToggle) {
      onNodeToggle(event, newExpanded)
    }

    setExpandedState(newExpanded)
  }

  /*
  * Selection Helpers
  */
  const lastSelectedNode = React.useRef(null)
  const lastSelectionWasRange = React.useRef(false)
  const currentRangeSelection = React.useRef([])

  const handleSingleSelect = (event, value) => {
    const newSelected = multiSelect ? [value] : value

    if (onNodeSelect) {
      onNodeSelect(event, newSelected)
    }

    setSelectedState(newSelected)
  }

  const selectNode = (event, id, multiple = false) => {
    if (id) {
      if (multiple) {
        // handleMultipleSelect(event, id)
      } else {
        handleSingleSelect(event, id)
      }
      lastSelectedNode.current = id
      lastSelectionWasRange.current = false
      currentRangeSelection.current = []

      return true
    }
    return false
  }

  const prevChildIds = React.useRef([])
  const [childrenCalculated, setChildrenCalculated] = React.useState(false)
  React.useEffect(() => {
    const childIds = []

    React.Children.forEach(children, (child) => {
      if (React.isValidElement(child) && child.props.nodeId) {
        childIds.push(child.props.nodeId)
      }
    })
    if (arrayDiff(prevChildIds.current, childIds)) {
      nodeMap.current[-1] = { parent: null, children: childIds }

      childIds.forEach((id, index) => {
        if (index === 0) {
          setTabbable(id)
        }
      })
      visibleNodes.current = nodeMap.current[-1].children
      prevChildIds.current = childIds
      setChildrenCalculated(true)
    }
  }, [children])

  React.useEffect(() => {
    const buildVisible = (nodes) => {
      let list = []
      for (let i = 0; i < nodes.length; i += 1) {
        const item = nodes[i]
        list.push(item)
        const childs = nodeMap.current[item].children
        if (isExpanded(item) && childs) {
          list = list.concat(buildVisible(childs))
        }
      }
      return list
    }

    if (childrenCalculated) {
      visibleNodes.current = buildVisible(nodeMap.current[-1].children)
    }
  }, [expanded, childrenCalculated, isExpanded, children])

  const noopSelection = () => {
    return false
  }

  return (
    <TreeViewContext.Provider
      value={{
        icons: { defaultCollapseIcon, defaultExpandIcon, defaultParentIcon, defaultEndIcon },
        focus,
        focusFirstNode,
        focusLastNode,
        focusNextNode,
        focusPreviousNode,
        // focusByFirstCharacter,
        // expandAllSiblings,
        toggleExpansion,
        isExpanded,
        isFocused,
        isSelected,
        selectNode: disableSelection ? noopSelection : selectNode,
        // selectRange: disableSelection ? noopSelection : selectRange,
        // selectNextNode: disableSelection ? noopSelection : selectNextNode,
        // selectPreviousNode: disableSelection ? noopSelection : selectPreviousNode,
        // rangeSelectToFirst: disableSelection ? noopSelection : rangeSelectToFirst,
        // rangeSelectToLast: disableSelection ? noopSelection : rangeSelectToLast,
        // selectAllNodes: disableSelection ? noopSelection : selectAllNodes,
        isTabbable,
        multiSelect,
        getParent,
        // mapFirstChar,
        // addNodeToNodeMap,
        // removeNodeFromNodeMap,
      }}
    >
      <ul
        role="tree"
        aria-multiselectable={multiSelect}
        className={cn(classes.root, className)}
        ref={ref}
        {...other}
      >
        {children}
      </ul>
    </TreeViewContext.Provider>
  )
})

TreeView.propTypes = {
  // ----------------------------- Warning --------------------------------
  // | These PropTypes are generated from the TypeScript type definitions |
  // |     To update them edit the d.ts file and run "yarn proptypes"     |
  // ----------------------------------------------------------------------
  /**
   * The content of the component.
   */
  children: PropTypes.node,
  /**
   * Override or extend the styles applied to the component.
   * See [CSS API](#css) below for more details.
   */
  classes: PropTypes.object,
  /**
   * @ignore
   */
  className: PropTypes.string,
  /**
   * The default icon used to collapse the node.
   */
  defaultCollapseIcon: PropTypes.node,
  /**
   * The default icon displayed next to a end node. This is applied to all
   * tree nodes and can be overridden by the TreeItem `icon` prop.
   */
  defaultEndIcon: PropTypes.node,
  /**
   * Expanded node ids. (Uncontrolled)
   */
  defaultExpanded: PropTypes.arrayOf(PropTypes.string),
  /**
   * The default icon used to expand the node.
   */
  defaultExpandIcon: PropTypes.node,
  /**
   * The default icon displayed next to a parent node. This is applied to all
   * parent nodes and can be overridden by the TreeItem `icon` prop.
   */
  defaultParentIcon: PropTypes.node,
  /**
   * Selected node ids. (Uncontrolled)
   * When `multiSelect` is true this takes an array of strings; when false (default) a string.
   */
  defaultSelected: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.string), PropTypes.string]),
  /**
   * If `true` selection is disabled.
   */
  disableSelection: PropTypes.bool,
  /**
   * Expanded node ids. (Controlled)
   */
  expanded: PropTypes.arrayOf(PropTypes.string),
  /**
   * If true `ctrl` and `shift` will trigger multiselect.
   */
  multiSelect: PropTypes.bool,
  /**
   * Callback fired when tree items are selected/unselected.
   *
   * @param {object} event The event source of the callback
   * @param {(array|string)} value of the selected nodes. When `multiSelect` is true
   * this is an array of strings; when false (default) a string.
   */
  onNodeSelect: PropTypes.func,
  /**
   * Callback fired when tree items are expanded/collapsed.
   *
   * @param {object} event The event source of the callback.
   * @param {array} nodeIds The ids of the expanded nodes.
   */
  onNodeToggle: PropTypes.func,
  /**
   * Selected node ids. (Controlled)
   * When `multiSelect` is true this takes an array of strings; when false (default) a string.
   */
  selected: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.string), PropTypes.string]),
}

export default withStyles(styles, { name: 'TreeView' })(TreeView)
