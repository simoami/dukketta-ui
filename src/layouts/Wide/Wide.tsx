import React, { FC, PropsWithChildren, useEffect } from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
import { inject } from 'mobx-react'
import ContainerWithSidebar from '@/layouts/components/ContainerWithSidebar'

const styles = () => ({
  root: {
    flex: 1,
    // padding: theme.spacing(3.75),
    minWidth: 0 /* keep children from stretching container */,
  },
})

interface ContentProps extends PropsWithChildren {
  classes: Record<keyof ReturnType<typeof styles>, string>
}
const Content: FC<ContentProps> = ({ classes, children, ...props }) => {
  return (
    <main id="main-content" className={classes.root} {...props}>
      {children}
    </main>
  )
}
const StyledContent = withStyles(styles)(Content)

interface WideProps extends PropsWithChildren {
  viewStore: any
}

const Wide: FC<WideProps> = ({ children, viewStore }) => {
  useEffect(() => {
    viewStore.hideLoadingMask()
  }, [viewStore])

  return (
    <ContainerWithSidebar>
      <StyledContent>{children}</StyledContent>
    </ContainerWithSidebar>
  )
}

Wide.propTypes = {
  // children: PropTypes.node,
  viewStore: PropTypes.object.isRequired,
}

export default inject('viewStore', 'userStore', 'authStore')(Wide)
