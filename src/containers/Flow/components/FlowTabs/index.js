import React from 'react'
import PropTypes from 'prop-types'
import { inject, observer } from 'mobx-react'
import { withStyles } from '@material-ui/core/styles'
import { darken } from '@material-ui/core/styles/colorManipulator'
// Components
import { FormattedMessage } from 'react-intl'
import Button from '@material-ui/core/Button'
import { NavLink } from 'react-router-dom'
import SettingsIcon from '@material-ui/icons/Settings'
import Tooltip from '@material-ui/core/Tooltip'

const angleWidth = 10
const styles = theme => ({
  root: theme.mixins.gutters({
    paddingBottom: 12,
    display: 'flex',
    alignItems: 'stretch',
  }),
  settings: {
    backgroundColor: theme.standards.colors.gray[200],
    color: theme.palette.getContrastText(theme.standards.colors.gray[200]),
    paddingLeft: 14,
    paddingRight: 14,
    paddingTop: 0,
    paddingBottom: 0,
    marginRight: theme.spacing(1 / 2),
    minWidth: 0,
    minHeight: 0,
    '&.active': {
      background: theme.standards.colors.gray[1000],
      color: theme.palette.common.white,
      cursor: 'pointer',
    },
    '& svg': {
      width: 16,
      height: 16,
    },
  },
  tabs: {
    display: 'inline-block',
    [theme.breakpoints.down('xs')]: {
      flex: 1,
      display: 'flex',
    },
  },
  tab: {
    fontWeight: 400,
    backgroundColor: theme.standards.colors.gray[200],
    color: theme.palette.getContrastText(theme.standards.colors.gray[200]),
    paddingLeft: 14,
    paddingRight: 14,
    marginRight: angleWidth + 3,
    minWidth: 'auto',
    flex: 1,
    '&:not(:first-child)': {
      borderTopLeftRadius: 0,
      borderBottomLeftRadius: 0,
    },
    '&:not(:last-child)': {
      borderTopRightRadius: 0,
      borderBottomRightRadius: 0,
    },
    '&:before': {
      content: '""',
      display: 'block',
      width: 0,
      height: 0,
      position: 'absolute',
      top: 0,
      left: -angleWidth,
      border: '17px solid transparent',
      borderLeftWidth: angleWidth,
      borderRightWidth: 0,
      borderColor: theme.standards.colors.gray[200],
      borderLeftColor: 'transparent',
      transition: 'all 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
    },
    '&:after': {
      content: '""',
      display: 'block',
      width: 0,
      height: 0,
      position: 'absolute',
      top: 0,
      right: -angleWidth,
      border: '17px solid transparent',
      borderLeftWidth: angleWidth,
      borderRightWidth: 0,
      borderLeftColor: theme.standards.colors.gray[200],
      transition: 'all 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
    },
    '&:first-of-type': {
      borderRadius: '2px 0 0 2px',
      paddingLeft: 15,
      '&:before': {
        display: 'none',
      },
    },
    '&:last-of-type': {
      borderRadius: '0 2px 2px 0',
      marginRight: theme.spacing(1 / 2),
      paddingRight: 15,
      '&:after': {
        display: 'none',
      },
    },
    '&:hover': {
      backgroundColor: darken(
        theme.standards.colors.gray[200],
        theme.palette.tonalOffset
      ),
      '&:before': {
        borderColor: darken(
          theme.standards.colors.gray[200],
          theme.palette.tonalOffset
        ),
        borderLeftColor: 'transparent',
      },
      '&:after': {
        borderLeftColor: darken(
          theme.standards.colors.gray[200],
          theme.palette.tonalOffset
        ),
      },
    },
    '&.active': {
      background: theme.standards.colors.gray[1000],
      color: theme.palette.common.white,
      cursor: 'pointer',

      '&:before': {
        borderColor: theme.standards.colors.gray[1000],
        borderLeftColor: 'transparent',
      },

      '&:after': {
        borderLeftColor: theme.standards.colors.gray[1000],
      },

      '&:hover': {
        backgroundColor: darken(
          theme.standards.colors.gray[1000],
          theme.palette.tonalOffset
        ),
        borderColor: darken(
          theme.standards.colors.gray[1000],
          theme.palette.tonalOffset
        ),
        color: theme.palette.common.white,
        textDecoration: 'none',

        '&:before': {
          borderColor: darken(
            theme.standards.colors.gray[1000],
            theme.palette.tonalOffset
          ),
          borderLeftColor: 'transparent',
        },

        '&:after': {
          borderLeftColor: darken(
            theme.standards.colors.gray[1000],
            theme.palette.tonalOffset
          ),
        },
      },
    },
  },
})

const AdapterNavLink = React.forwardRef((props, ref) => (
  <NavLink innerRef={ref} {...props} />
))
AdapterNavLink.displayName = 'AdapterNavLink'

const mapStateToProps = stores => ({
  flowStore: stores.flowStore,
  flow: stores.flowStore.item,
})

@inject(mapStateToProps)
@observer
class FlowTabs extends React.Component {
  render () {
    const { classes, match } = this.props

    return (
      <div className={classes.root}>
        <div className={classes.tabs}>
          <Button
            component={AdapterNavLink}
            to={`${match.url}`}
            exact
            className={classes.tab}
          >
            <FormattedMessage id="flows.assumptions.title" />
          </Button>
          <Button
            component={AdapterNavLink}
            to={`${match.url}/output`}
            className={classes.tab}
          >
            <FormattedMessage id="flows.output.title" />
          </Button>
        </div>
        <Button
          component={AdapterNavLink}
          to={`${match.url}/settings`}
          className={classes.settings}
        >
          <Tooltip
            placement="top"
            title={<FormattedMessage id="flows.settings.title" />}
          >
            <SettingsIcon />
          </Tooltip>
        </Button>
      </div>
    )
  }
}

FlowTabs.propTypes = {
  classes: PropTypes.object.isRequired,
}

export default withStyles(styles)(FlowTabs)
