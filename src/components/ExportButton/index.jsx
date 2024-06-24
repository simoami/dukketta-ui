import React, { useCallback, useState } from 'react'
import classNames from 'classnames'
import { withStyles } from '@material-ui/core/styles'
import PropTypes from 'prop-types'
import Fade from '@material-ui/core/Fade'
import { IconButton, Menu, MenuItem } from '@material-ui/core'
import DownloadIcon from '@/components/SvgIcons/Download'

const styles = (theme) => ({
  root: {
    '&.active': {
      background: theme.palette.primary.main[500],
      // color: theme.palette.common.white,
      '& svg': {
        // fill: theme.palette.common.white,
      },
    },
  },
  divider: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1),
  },
  leftIcon: {
    marginRight: theme.spacing(2),
  },
  link: {},
})

const ExportButton = ({ classes, className, onDownload }) => {
  const [anchorEl, setAnchorEl] = useState(null)

  const handleOpen = useCallback((event) => {
    setAnchorEl(event.currentTarget)
  }, [])

  const handleClose = useCallback(() => {
    setAnchorEl(null)
  }, [])

  const handleClick = useCallback(
    (format) => (event) => {
      handleClose()
      onDownload && onDownload(format)
    },
    [handleClose, onDownload],
  )

  return (
    <>
      <IconButton
        variant={anchorEl ? 'default' : 'outlined'}
        color={anchorEl ? 'primary' : 'default'}
        className={classNames(classes.root, { active: anchorEl }, className)}
        onClick={handleOpen}
      >
        <DownloadIcon />
      </IconButton>
      <Menu
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleClose}
        getContentAnchorEl={null}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        TransitionComponent={Fade}
      >
        <MenuItem onClick={handleClick('csv')} className={classes.link}>
          <DownloadIcon className={classes.leftIcon} fontSize="small" />
          Download as CSV
        </MenuItem>
      </Menu>
    </>
  )
}

ExportButton.propTypes = {
  classes: PropTypes.object.isRequired,
  className: PropTypes.string,
  onDownload: PropTypes.func.isRequired,
}

export default withStyles(styles)(ExportButton)
