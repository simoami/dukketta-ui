import React from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
import { useParams } from 'react-router-dom'
// Components
import Typography from '@material-ui/core/Typography'
import FlowLabel from 'components/FlowLabel'
import { Trans } from 'react-i18next'
import { useFlow } from 'core/api/flows'

const styles = (theme) => ({
  root: {
    marginBottom: theme.spacing(3),
  },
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
      marginRight: theme.spacing(0.5),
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
    borderRadius: theme.spacing(0.5),
    lineHeight: 1.9,
    marginLeft: theme.spacing(1),
  },
})

const FlowHeader = ({ classes }) => {
  const { flowId } = useParams()
  const { data: flow } = useFlow(flowId)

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
                <Trans i18nKey={`flows.common.type.${flow.type}`} />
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

FlowHeader.propTypes = {
  classes: PropTypes.object.isRequired,
}

export default withStyles(styles)(FlowHeader)
