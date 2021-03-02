import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
import { inject } from 'mobx-react'
import ContainerWithSidebar from 'layouts/components/ContainerWithSidebar'

const Content = withStyles(theme => ({
  root: {
    flex: 1,
    // padding: theme.spacing(3.75),
    minWidth: 0, /* keep children from stretching container */
  },
}))(function Content({ classes, children, ...props }) { return <main id="main-content" className={classes.root} {...props}>{children}</main> })

const Wide = props => {
  const { children, viewStore } = props

  useEffect(() => {
    viewStore.hideLoadingMask()
  }, [viewStore])

  return (
    <ContainerWithSidebar>
      <Content>{children}</Content>
    </ContainerWithSidebar>
  )
}

Wide.propTypes = {
  children: PropTypes.node,
  viewStore: PropTypes.object.isRequired,
}

export default inject('viewStore', 'userStore', 'authStore')(Wide)
