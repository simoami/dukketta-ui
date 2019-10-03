import React from 'react'
import PropTypes from 'prop-types'
import { inject, observer } from 'mobx-react'
import { withStyles } from '@material-ui/core/styles'

// Components
import Typography from '@material-ui/core/Typography'
import FlowLabel from 'components/FlowLabel'
import { FormattedMessage } from 'react-intl'

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: 12,
    paddingBottom: 12,
  }),
  left: {
    flex: 1,
  },
  expandingIcon: {
    border: `1px solid ${theme.standards.colors.gray[300]}`,
    background: theme.palette.common.white,
    display: 'flex',
    alignItems: 'center',
    height: 28,
    marginRight: theme.spacing(1),
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
    borderRadius: theme.spacing(2),
    overflow: 'hidden',
    '&:hover $iconLabel': {
      maxWidth: 100,
    },
  },
  iconLabel: {
    maxWidth: 0,
    overflow: 'hidden',
    textTransform: 'uppercase',
    transition: 'max-width 0.3s ease-out',
    '& > *': {
      marginRight: theme.spacing(1 / 2),
    },
  },
  icon: {
    height: 28,
  },
  title: {
    display: 'flex',
    alignItems: 'center',
  },
  inactiveBadge: {
    background: theme.palette.grey[300],
    padding: theme.spacing(0, 1),
    borderRadius: theme.spacing(1 / 2),
    lineHeight: 1.9,
    marginLeft: theme.spacing(1),
  },
})

const mapStateToProps = stores => ({
  flowStore: stores.flowStore,
  flow: stores.flowStore.item,
})

@inject(mapStateToProps)
@observer
class FlowHeader extends React.Component {
  render () {
    const { classes, flow } = this.props

    return (
      <div className={classes.root}>
        <div className={classes.left}>
          {flow && (
            <div className={classes.title}>
              <div className={classes.expandingIcon}>
                <FlowLabel
                  noTooltip
                  noLabel
                  type={flow.type}
                  className={classes.icon}
                />
                <Typography variant="body2" className={classes.iconLabel}>
                  <FormattedMessage id={`flows.common.type.${flow.type}`} />
                </Typography>
              </div>
              <Typography variant="h6">{flow.name}</Typography>
              {flow.disabled && (
                <Typography
                  variant="overline"
                  className={classes.inactiveBadge}
                >
                  Inactive
                </Typography>
              )}
            </div>
          )}
        </div>
      </div>
    )
  }
}

FlowHeader.propTypes = {
  classes: PropTypes.object.isRequired,
  flow: PropTypes.object,
}

export default withStyles(styles)(FlowHeader)
