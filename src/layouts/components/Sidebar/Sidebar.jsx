import React, { useCallback, useMemo } from 'react'
import cn from 'classnames'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import { Drawer } from '@material-ui/core'
import SidebarSection from './components/SidebarSection'
import { SidebarNav } from './components'

const useStyles = makeStyles(theme => ({
  drawer: {
    boxSizing: 'border-box',
    backgroundColor: theme.standards.colors.gray[300],
    paddingTop: theme.mixins.toolbar.minHeight,
    width: 240,
  },
  sections: {
    backgroundColor: theme.palette.white,
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    paddingTop: theme.spacing(1),
    '& > .sidebar-section:first-child': {
      paddingTop: 14,
      paddingBottom: 14,
    },
    '& > .sidebar-section:not(first-child)': {
      paddingTop: 8,
      paddingBottom: 8,
    },
    '& > .sidebar-section:not(:last-child)': {
      borderBottom: `1px solid ${theme.palette.divider}`,
    },
  },
  divider: {
    margin: theme.spacing(2, 0),
  },
}))

const Sidebar = props => {
  const { open, variant, onClose, className, topSections = [], bottomSections = [], children, ...rest } = props

  const classes = useStyles()

  const renderSection = useCallback(({ title, pages, actions, showActionsOnHover, disableGutters }, index) => (
    <SidebarSection
      key={`section-${index}`}
      title={title}
      actions={actions}
      showActionsOnHover={showActionsOnHover}
      disableGutters={disableGutters}
    >
      <SidebarNav pages={pages} />
    </SidebarSection>
  ), [])

  const topFilteredSections = useMemo(() => topSections.filter(s => !s.mobileOnly || variant === 'temporary'), [topSections, variant])
  const bottomFilteredSections = useMemo(() => bottomSections.filter(s => !s.mobileOnly || variant === 'temporary'), [bottomSections, variant])

  return (
    <Drawer
      anchor="left"
      classes={{ paper: classes.drawer }}
      onClose={onClose}
      open={open}
      variant={variant}
    >
      <div
        {...rest}
        className={cn(classes.sections, className)}
      >
        {topFilteredSections.map(renderSection)}
        {children}
        {bottomFilteredSections.map(renderSection)}
      </div>
    </Drawer>
  )
}

Sidebar.propTypes = {
  className: PropTypes.string,
  onClose: PropTypes.func,
  open: PropTypes.bool.isRequired,
  variant: PropTypes.string.isRequired,
  topSections: PropTypes.arrayOf(PropTypes.object),
  bottomSections: PropTypes.arrayOf(PropTypes.object),
}

export default Sidebar
