import React, { useCallback, useRef } from 'react'
import PropTypes from 'prop-types'
import copy from 'copy-to-clipboard'
import { TextField, InputAdornment, makeStyles, IconButton } from '@material-ui/core'
import ClipboardIcon from '@material-ui/icons/AssignmentOutlined'
import { notify } from 'components/Notifications'
/* component styles */
const useStyles = makeStyles(theme => ({
  icon: {
    color: theme.standards.colors.gray[600],
  },
  inputBase: {
    paddingRight: theme.spacing(1),
  },
}))

const ClipboardField = ({ value, muted, ...rest }) => {
  const classes = useStyles()
  const textInput = useRef(null)

  const handleSelectAll = useCallback(() => {
    textInput.current.select()
    textInput.current.focus()
  }, [])

  const handleCopyToClipboard = useCallback(() => {
    handleSelectAll()
    copy(value)
    !muted && notify({ message: 'Copied to clipboard', type: 'success' })
  }, [muted, handleSelectAll, value])

  return (
    <TextField
      inputRef={textInput}
      value={value}
      readOnly
      InputLabelProps={{ shrink: true }}
      InputProps={{
        classes: { root: classes.inputBase },
        onMouseDown: handleSelectAll,
        onMouseUp: handleSelectAll,
        endAdornment: (
          <InputAdornment position="end">
            <IconButton
              aria-label="Copy to clipboard"
              onClick={handleCopyToClipboard}
            >
              <ClipboardIcon className={classes.icon} />
            </IconButton>
          </InputAdornment>),
      }}
      {...rest}
    />

  )
}

ClipboardField.propTypes = {
  value: PropTypes.string,
  muted: PropTypes.bool,
}

export default ClipboardField
