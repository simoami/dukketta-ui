import React from 'react'
import PropTypes from 'prop-types'
import Tooltip from '@material-ui/core/Tooltip'
import HelpOutlineIcon from '@material-ui/icons/HelpOutline'
import QuestionIcon from 'components/SvgIcons/Question'
import { makeStyles } from '@material-ui/core/styles'
import cn from 'classnames'

const useStyles = makeStyles(theme => ({
  tooltip: {
    maxWidth: 300,
  },
  infoTip: {
    color: theme.standards.colors.gray[600],
    marginTop: -1,
    marginLeft: theme.spacing(1 / 2),
    marginRight: theme.spacing(1 / 2),
    width: 14,
    height: 14,
    verticalAlign: 'middle',
  },
}))

function HelpIcon({ className, placement, text }) {
  const classes = useStyles()
  return (
    <Tooltip
      classes={{ popper: classes.tooltip }}
      placement={placement}
      title={text}
    >
      <QuestionIcon
        tabIndex="0"
        className={cn(classes.infoTip, className)}
      />
    </Tooltip>
  )
}

HelpIcon.propTypes = {
  className: PropTypes.string,
  placement: PropTypes.string,
  text: PropTypes.node.isRequired,
}

HelpIcon.defaultProps = {
  placement: 'top',
}

export default HelpIcon
