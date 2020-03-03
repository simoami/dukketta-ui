import React, { useState, useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import cn from 'classnames'

/**
 * Scrollable Container
 */
const ScrollView = ({ className, styles, children, horizontal = false, initialScrollPos = 0, onScroll }) => {
  const [scrollPos, setScrollPos] = useState(initialScrollPos)
  const scrollEl = useRef()

  const _onScroll = event => {
    const scrollPos = horizontal ? event.currentTarget.scrollLeft : event.currentTarget.scrollTop
    // fire a custom onScroll if provided
    onScroll && onScroll(scrollPos)
    setScrollPos(scrollPos)
  }

  // const scrollToStart = () => {
  //   setScrollPos('start')
  // }

  // const scrollToEnd = () => {
  //   setScrollPos('end')
  // }

  // const getScrollPosition = () => scrollPos

  // const scrollTo = (pos) => {
  //   setScrollPos(pos)
  // }

  useEffect(() => {
    const DOMNode = scrollEl.current
    if (scrollPos === 'end') {
      if (horizontal) {
        DOMNode.scrollLeft = DOMNode.scrollWidth - DOMNode.offsetWidth
        setScrollPos(DOMNode.scrollLeft)
      } else {
        DOMNode.scrollTop = DOMNode.scrollHeight - DOMNode.offsetHeight
        setScrollPos(DOMNode.scrollTop)
      }
    } else if (scrollPos === 'start') {
      if (horizontal) {
        DOMNode.scrollLeft = 0
      } else {
        DOMNode.scrollTop = 0
      }
      setScrollPos(0)
    }
  }, [horizontal, scrollPos])

  return (
    <div
      ref={scrollEl}
      className={cn('scroll', className)}
      style={{
        overflowY: horizontal ? 'hidden' : 'auto',
        overflowX: horizontal ? 'auto' : 'hidden',
        ...styles,
      }}
      onScroll={_onScroll}
    >
      {children}
    </div>
  )
}

ScrollView.propTypes = {
  // width: PropTypes.any,
  // height: PropTypes.any,
  horizontal: PropTypes.bool,
  initialScrollPos: PropTypes.number,
}

export default ScrollView
