import React, { useState, useCallback, useRef } from 'react'
import { makeStyles } from '@material-ui/core/styles'
import { emphasize } from '@material-ui/core/styles/colorManipulator'
import Input from '@material-ui/core/Input'
import FilledInput from '@material-ui/core/FilledInput/FilledInput'
import OutlinedInput from '@material-ui/core/OutlinedInput'
import InputLabel from '@material-ui/core/InputLabel'
import FormControl from '@material-ui/core/FormControl'
import FormHelperText from '@material-ui/core/FormHelperText'
import Chip from '@material-ui/core/Chip'
import cn from 'classnames'

const variantComponent = {
  standard: Input,
  filled: FilledInput,
  outlined: OutlinedInput,
}

const useStyles = makeStyles(theme => {
  const backgroundColor = theme.palette.type === 'light'
    ? theme.palette.grey[300]
    : theme.palette.grey[700]
  return {
    chipContainer: {
      display: 'flex',
      alignItems: 'center',
      flexWrap: 'wrap',
      cursor: 'text',
      marginBottom: -2,
      minHeight: 40,
      '&$labeled&$standard': {
        marginTop: 18,
      },
      // padding: theme.spacing(0.5),
    },
    chip: {
      margin: theme.spacing(0.5, 1, 0.5, 0),
    },
    focusedChip: {
      background: emphasize(backgroundColor, 0.08),
    },
    input: {
      flex: 1,
      fontSize: 'inherit',
    },
    label: {
      top: 4,
      '&$outlined&:not($labelShrink)': {
        top: 2,
        '$marginDense &': {
          top: 5,
        },
      },
      '&$filled&:not($labelShrink)': {
        top: 15,
        '$marginDense &': {
          top: 20,
        },
      },
    },
    outlined: {
      '& input': {
        height: 16,
        paddingTop: 4,
        paddingBottom: 12,
        marginTop: 4,
        marginBottom: 4,
      },
    },
    filled: {
      '& input': {
        height: 22,
        marginBottom: 4,
        marginTop: 4,
        paddingTop: 0,
      },
      '$marginDense & input': {
        height: 26,
      },
    },
    labelShrink: {
      top: 0,
    },
    helperText: {
      // marginBottom: -20,
    },
    labeled: {},
    standard: {},
    focused: {},
    disabled: {},
    marginDense: {},
  }
})

export default function RecipientField({
  className, required, disabled, readOnly, label, id,
  variant = 'standard',
  disableUnderline = false,
  inputValue = '',
  helperText,
  InputProps = {},
  InputLabelProps = {},
  FormHelperTextProps,
  onFocus,
  onBlur,
  onChange,
  onDelete,
  ...other
}) {
  const classes = useStyles()
  const [chips, setChips] = useState([])
  const [value, setValue] = useState(inputValue || '')
  const [error, setError] = useState(null)
  const [focusedChip, setFocusedChip] = useState(null)
  const [isFocused, setIsFocused] = useState(false)

  const actualInputRef = useRef()
  const hasInput = value.length > 0
  const shrinkFloatingLabel = InputLabelProps.shrink != null
    ? InputLabelProps.shrink
    : (label != null && (hasInput || isFocused || chips.length > 0))

  const isInList = useCallback(email => {
    return chips.includes(email)
  }, [chips])

  const isEmail = useCallback(email => {
    return /[\w\d.-]+@[\w\d.-]+\.[\w\d.-]+/.test(email)
  }, [])

  const focus = useCallback(() => {
    actualInputRef.current.focus()
    if (focusedChip != null) {
      setFocusedChip(null)
    }
  }, [focusedChip])

  const handleInputFocus = useCallback((event) => {
    setIsFocused(true)
    onFocus && onFocus(event)
  }, [onFocus])

  const handleInputBlur = useCallback((event) => {
    onBlur && onBlur(event)
    setIsFocused(false)
    if (focusedChip != null) {
      setFocusedChip(null)
    }
  }, [focusedChip, onBlur])

  const handleDeleteChip = useCallback((chip, i) => {
    if (!value) {
      const newChips = chips.slice()
      const changed = newChips.splice(i, 1) // remove the chip at index i
      if (changed) {
        let newFocusedChip = focusedChip
        if (newFocusedChip === i) {
          newFocusedChip = null
        } else if (newFocusedChip > i) {
          newFocusedChip = newFocusedChip - 1
        }
        setChips(newChips)
        setFocusedChip(newFocusedChip)
        onChange && onChange(newChips)
      }
    } else if (onDelete) {
      onDelete(chip, i)
    }
  }, [chips, focusedChip, onChange, onDelete, value])

  const isValid = useCallback(email => {
    let error = null
    if (isInList(email)) {
      error = `${email} has already been added.`
    }

    if (!isEmail(email)) {
      error = `${email} is not a valid email address.`
    }

    if (error) {
      setError(error)
      return false
    }
    return true
  }, [isEmail, isInList])

  const handleKeyDown = useCallback(event => {
    const filteredValue = value.trim().toLowerCase()
    switch (event.key) {
      case 'Backspace':
        if (event.target.value === '') {
          if (focusedChip != null) {
            handleDeleteChip(chips[focusedChip], focusedChip)
            if (focusedChip > 0) {
              setFocusedChip(focusedChip - 1)
            }
          } else {
            setFocusedChip(chips.length - 1)
          }
        }
        break
      case 'Delete':
        if (event.target.value === '' && focusedChip != null) {
          handleDeleteChip(chips[focusedChip], focusedChip)
          if (focusedChip <= chips.length - 1) {
            setFocusedChip(focusedChip) // ?? no change
          }
        }
        break
      case 'Enter':
      case 'Tab':
      case ',':
        if (event.key === 'Tab' && event.target.value === '') return
        event.preventDefault()
        if (isInList(filteredValue)) {
          setValue('')
        } else if (filteredValue && isValid(filteredValue)) {
          const newChips = [...chips, filteredValue]
          setChips(newChips)
          setValue('')
          onChange && onChange(newChips)
        }
        break
      case 'ArrowLeft':
        if (focusedChip == null && event.target.value === '' && chips.length) {
          setFocusedChip(chips.length - 1)
        } else if (focusedChip != null && focusedChip > 0) {
          setFocusedChip(focusedChip - 1)
        }
        break
      case 'ArrowRight':
        if (focusedChip != null && focusedChip < chips.length - 1) {
          setFocusedChip(focusedChip + 1)
        } else {
          setFocusedChip(null)
        }
        break

      default:
        setFocusedChip(null)
        break
    }
  }, [chips, focusedChip, handleDeleteChip, isInList, isValid, onChange, value])

  const handleChange = useCallback(event => {
    setValue(event.target.value)
    setError(null)
  }, [])

  const handleDelete = useCallback(chip => {
    const newChips = chips.filter(i => i !== chip)
    setChips(newChips)
    onChange && onChange(newChips)
  }, [chips, onChange])

  const handlePaste = useCallback(event => {
    event.preventDefault()
    const paste = event.clipboardData.getData('text')
    const emails = paste.match(/[\w\d.-]+@[\w\d.-]+\.[\w\d.-]+/g)

    if (emails) {
      const toBeAdded = emails.filter(email => !isInList(email))
      const newChips = [...chips, ...toBeAdded]
      setChips(newChips)
      onChange && onChange(newChips)
    }
  }, [chips, isInList, onChange])

  const chipComponents = chips.map((chip, index) => (
    <Chip
      key={chip}
      label={chip}
      onDelete={() => handleDelete(chip)}
      className={cn(classes.chip, {
        [classes.focusedChip]: focusedChip === index,
      })}
    />
  ))

  const InputMore = {}
  if (variant === 'outlined') {
    InputMore.notched = shrinkFloatingLabel
    InputMore.labelWidth =
      (shrinkFloatingLabel && this.labelNode && this.labelNode.offsetWidth) ||
      0
  }

  if (variant !== 'standard') {
    InputMore.startAdornment = (
      <>{chipComponents}</>
    )
  } else {
    InputProps.disableUnderline = true
  }
  const InputComponent = variantComponent[variant]

  return (
    <FormControl
      className={cn(className, classes.root, {
        [classes.marginDense]: other.margin === 'dense',
      })}
      error={Boolean(error)}
      required={required}
      onClick={focus}
      disabled={disabled}
      variant={variant}
      {...other}
    >
      {label && (
        <InputLabel
          htmlFor={id}
          classes={{ root: cn(classes[variant], classes.label), shrink: classes.labelShrink }}
          shrink={shrinkFloatingLabel}
          focused={isFocused}
          variant={variant}
          {...InputLabelProps}
        >
          {label}
        </InputLabel>
      )}

      <div
        className={cn(
          classes[variant],
          classes.chipContainer,
          {
            [classes.focused]: isFocused,
            [classes.underline]: !disableUnderline && variant === 'standard',
            [classes.disabled]: disabled,
            [classes.labeled]: label != null,
            [classes.error]: error,
          })}
      >
        {variant === 'standard' && chipComponents}
        <InputComponent
          id={id}
          inputRef={actualInputRef}
          className={classes.input}
          classes={{
            input: cn(classes.input, classes[variant]),
            root: cn(classes.inputRoot, classes[variant]),
          }}
          value={value}
          placeholder={chips.length ? '' : 'Type or paste email addresses and press `Enter`...'}
          onKeyDown={handleKeyDown}
          onChange={handleChange}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
          onPaste={handlePaste}
          readOnly={readOnly}
          {...InputProps}
          {...InputMore}
        />
      </div>
      {(error || helperText) && (
        <FormHelperText
          {...FormHelperTextProps}
          className={FormHelperTextProps ? cn(FormHelperTextProps.className, classes.helperText) : classes.helperText}
        >
          {error || helperText}
        </FormHelperText>
      )}
    </FormControl>

  )
}
