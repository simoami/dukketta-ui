import { FC, useState } from 'react'
import PropTypes from 'prop-types'
import { Trans } from 'react-i18next'
import { withStyles } from '@material-ui/core/styles'
import Typography from '@material-ui/core/Typography'
import Button from '@material-ui/core/Button'
import Popover, { PopoverOrigin } from '@material-ui/core/Popover'
import IconButton from '@material-ui/core/IconButton'
import ArrowDownwardIcon from '@material-ui/icons/ArrowDownward'
import ArrowUpwardIcon from '@material-ui/icons/ArrowUpward'

const styles: Parameters<typeof withStyles>[0] = (theme) => ({
  container: {
    margin: theme.spacing(2),
  },
  yearContainer: {
    display: 'flex',
    alignItems: 'center',
    paddingBottom: theme.spacing(2),
  },
  yearButton: {
    width: 40,
    height: 40,
  },
  yearLabel: {
    fontSize: 16,
    fontWeight: theme.typography.fontWeightMedium,
    flex: 1,
    paddingLeft: theme.spacing(2),
  },
  monthContainer: {
    boxSizing: 'border-box',
    width: 292,
  },
  monthButton: {
    textTransform: 'none',
    boxShadow: 'none',
    fontSize: 13,
    width: 40,
    height: 40,
    fontWeight: theme.typography.fontWeightRegular,
    margin: theme.spacing(0, 1.5, 2, 0),
    '&:nth-child(4n+4)': {
      marginRight: 0,
    },
  },
  actionBar: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
})

interface YearSelectorProps {
  classes: Record<keyof ReturnType<typeof styles>, string>
  year: number
  onPrevious: () => void
  onNext: () => void
}

const YearSelector: FC<YearSelectorProps> = ({ classes, year, onPrevious, onNext }) => {
  return (
    <div className={classes.yearContainer}>
      <Typography variant="body1" className={classes.yearLabel}>
        {year}
      </Typography>
      <div className={classes.yearLeftIcon}>
        <IconButton className={classes.yearButton} onClick={onPrevious}>
          <ArrowDownwardIcon />
        </IconButton>
      </div>
      <div className={classes.yearRightIcon}>
        <IconButton className={classes.yearButton} onClick={onNext}>
          <ArrowUpwardIcon />
        </IconButton>
      </div>
    </div>
  )
}

interface MonthSelectorProps {
  classes: Record<keyof ReturnType<typeof styles>, string>
  month: number
  year: number
  prevYear: number
  monthLabels: string[]
  onSelect: (index: number) => void
}

const MonthSelector: FC<MonthSelectorProps> = ({
  classes,
  month,
  year,
  prevYear,
  monthLabels,
  onSelect,
}) => {
  const today = new Date()
  const currentYear = today.getFullYear()
  const currentMonth = today.getMonth() + 1

  return (
    <div className={classes.monthContainer}>
      {monthLabels.map((monthLabel, index) => {
        const current = year === currentYear && index + 1 === currentMonth
        const selected = year === prevYear && month === index + 1
        return (
          <Button
            key={`month-button-${index}`}
            className={classes.monthButton}
            variant={selected ? 'contained' : 'text'}
            color={selected ? 'primary' : current ? 'secondary' : 'default'}
            size="small"
            onClick={() => onSelect(index + 1)}
          >
            {monthLabel}
          </Button>
        )
      })}
    </div>
  )
}

const StyledYearSelector = withStyles(styles)(YearSelector)
const StyledMonthSelector = withStyles(styles)(MonthSelector)

interface MonthPickerProps {
  id?: string
  classes: Record<keyof ReturnType<typeof styles>, string>
  month?: number
  year?: number
  open: boolean
  anchorEl?: Element
  anchorOrigin?: PopoverOrigin
  transformOrigin?: PopoverOrigin
  onClose?: () => void
  onChange?: (value: { month: number; year: number; stringValue: string } | null) => void
}

const monthLabels = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

const MonthPicker: FC<MonthPickerProps> = ({
  classes,
  month: defaultMonth = new Date().getMonth(),
  year: defaultYear = new Date().getFullYear(),
  open = false,
  anchorEl,
  anchorOrigin,
  transformOrigin,
  onClose: onCloseFn,
  onChange: onChangeFn,
  ...other
}) => {
  const [month, setMonth] = useState(defaultMonth)
  const [year, setYear] = useState(defaultYear)

  function onPreviousYear() {
    setYear(year - 1)
  }

  function onNextYear() {
    setYear(year + 1)
  }

  function onSelectMonth(month: number) {
    setMonth(month)
    onChange(month)
  }

  function onClose() {
    onCloseFn && onCloseFn()
  }

  function onClear() {
    onChangeFn && onChangeFn(null)
  }

  function onChange(month: number) {
    if (onChangeFn) {
      const stringValue = `${year}-${month > 9 ? month : `0${month}`}-01`
      onChangeFn({ month, year, stringValue })
    }
  }

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={anchorOrigin}
      transformOrigin={transformOrigin}
      {...other}
    >
      <div className={classes.container}>
        <StyledYearSelector year={year} onPrevious={onPreviousYear} onNext={onNextYear} />
        <StyledMonthSelector
          month={month}
          year={year}
          prevYear={year}
          monthLabels={monthLabels}
          onSelect={onSelectMonth}
        />
        <div className={classes.actionBar}>
          <Button onClick={onClear} color="primary">
            <Trans i18nKey="common.actions.clear" />
          </Button>
        </div>
      </div>
    </Popover>
  )
}

MonthPicker.propTypes = {
  // classes: PropTypes.object.isRequired,
  month: PropTypes.number.isRequired,
  year: PropTypes.number.isRequired,
  onClose: PropTypes.func,
  onChange: PropTypes.func,
}

export default withStyles(styles)(MonthPicker)
