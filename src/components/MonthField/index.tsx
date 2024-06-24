import { FC, KeyboardEventHandler, useState } from 'react'
import { makeStyles } from '@material-ui/core/styles'
import classnames from 'classnames'
import { injectIntl } from 'react-intl'
import MonthPicker from '@/components/MonthPicker'
import TextField from '@material-ui/core/TextField'
import InputAdornment from '@material-ui/core/InputAdornment'
import DateRangeIcon from '@material-ui/icons/DateRange'
import { parseDate } from '@/core/helpers/common'
import theme, { appThemeDefaults } from '@/theme'

/* component styles */
const useStyles = makeStyles<typeof theme>((theme) => ({
  pickerIcon: {
    color: appThemeDefaults.colors.gray[600],
  },
}))

interface MonthFieldProps {
  className?: string
  intl: any
  label: string
  value: any
  onChange: (event: MouseEvent | KeyboardEvent | { target: { value: string } }) => void
}

const MonthField: FC<MonthFieldProps> = ({ className, intl, label, value, onChange, ...props }) => {
  const classes = useStyles()
  const [monthPickerAnchorEl, setMonthPickerAnchorEl] = useState<EventTarget>()

  const onMonthPickerClick = <
    T extends { target: EventTarget | null; currentTarget: EventTarget | null },
  >(
    event: T,
  ) => {
    setMonthPickerAnchorEl(event.currentTarget || undefined)
  }

  const onMonthFieldKeyDown: KeyboardEventHandler<HTMLDivElement> = (event) => {
    // 'space', 'up', 'down'
    if ([32, 38, 40].indexOf(event.keyCode) !== -1) {
      event.preventDefault()
      const newEvent = new MouseEvent('click', {
        relatedTarget: event.target,
      })
      onMonthPickerClick(newEvent)
    }
  }

  function onMonthPickerClose() {
    setMonthPickerAnchorEl(undefined)
  }

  function handleChange(value: any) {
    onChange && onChange({ target: { value } })
    onMonthPickerClose()
  }
  const parsedDate = value ? parseDate(value) : null
  const formattedPeriod = value
    ? intl.formatDate(parsedDate, { year: 'numeric', month: 'short' })
    : ''

  return (
    <>
      <TextField
        fullWidth
        label={label}
        value={formattedPeriod}
        InputLabelProps={{ shrink: true }}
        InputProps={{
          // readOnly: true,
          endAdornment: (
            <InputAdornment position="end">
              <DateRangeIcon className={classes.pickerIcon} />
            </InputAdornment>
          ),
        }}
        aria-owns={monthPickerAnchorEl ? 'month-picker' : undefined}
        aria-haspopup="true"
        className={classnames(classes.root, classes.gutters, className)}
        onClick={onMonthPickerClick}
        onKeyDown={onMonthFieldKeyDown}
        {...props}
      />
      <MonthPicker
        id="month-picker"
        key={value}
        open={Boolean(monthPickerAnchorEl)}
        anchorEl={monthPickerAnchorEl as Element}
        year={parsedDate ? parsedDate.getFullYear() : undefined}
        month={parsedDate ? parsedDate.getMonth() + 1 : undefined}
        onClose={onMonthPickerClose}
        onChange={handleChange}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center',
        }}
      />
    </>
  )
}

export default injectIntl(MonthField)
