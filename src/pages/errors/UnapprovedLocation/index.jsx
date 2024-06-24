import React from 'react'
import { withStyles } from '@material-ui/core/styles'
import { withRouter } from 'react-router-dom'
import Content from '@/components/Content'
import compose from '@shopify/react-compose'
import EmptyState from '@/components/EmptyState'
import LocationImage from '@/components/SvgIcons/EmptyStates/Location'
import { Trans } from 'react-i18next'

const styles = (theme) => ({
  root: {
    flexGrow: 1,
    height: '100%',
    zIndex: 1,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'stretch',
    boxSizing: 'border-box',
  },
  toolbar: {
    background: 'white',
    boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight,
    paddingRight: theme.spacing(2),
  },
  content: {
    position: 'relative',
    top: '30%',
    textAlign: 'center',
  },
  title: {
    marginBottom: theme.spacing(3),
  },
  icon: {
    width: 128,
    height: 128,
    marginBottom: theme.spacing(3),
  },
})

const emptyStateProps = {
  header: <Trans i18nKey="errors.unapprovedLocation.title" />,
  description: <Trans i18nKey="errors.unapprovedLocation.description" />,
  image: <LocationImage />,
  imageWidth: 170,
  imageHeight: 89,
}

const UnapprovedLocation = ({ classes }) => {
  return (
    <div className={classes.root}>
      <Content>
        <EmptyState {...emptyStateProps} />
      </Content>
    </div>
  )
}
export default compose(withStyles(styles), withRouter)(UnapprovedLocation)
