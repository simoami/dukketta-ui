import React, { useState }  from 'react';
import { withStyles }       from '@material-ui/core/styles';
import classnames           from 'classnames';
import { injectIntl }       from 'react-intl';
import { compose }          from 'recompose';
import MonthPicker          from 'components/MonthPicker';
import TextField            from '@material-ui/core/TextField';
import InputAdornment       from '@material-ui/core/InputAdornment';
import DateRangeIcon        from '@material-ui/icons/DateRange';
import { parseDate }        from 'core/helpers/common';

/* component styles */
const styles = theme => ({
  pickerIcon: {
    color: theme.standards.colors.gray[500]
  }
});

function MonthField({className, classes, intl, label, value, onChange, ...props}) {

  const [monthPickerAnchorEl, setMonthPickerAnchorEl] = useState(null);

  function onMonthPickerClick(event) {

    setMonthPickerAnchorEl(event.currentTarget);
  }

  function onMonthPickerClose() {
    setMonthPickerAnchorEl(null);
  }

  function onMonthFieldKeyDown(event) {
    // 'space', 'up', 'down'
    if ([32, 38, 40].indexOf(event.keyCode) !== -1) {
      event.preventDefault();
      this.onMonthPickerClick(event)
    }
  }

  function onSet(value) {
    onChange && onChange({ target: { value }});
    onMonthPickerClose();
  }
  const parsedDate = value ? parseDate(value) : null;
  const formattedPeriod = value ? intl.formatDate(parsedDate, {year: 'numeric', month: 'short'}) : '';

  return (
    <React.Fragment>
      <TextField
        fullWidth
        label={label}
        value={ formattedPeriod }
        InputLabelProps={{shrink: true}}
        InputProps={{
          //readOnly: true,
          endAdornment: <InputAdornment position="end"><DateRangeIcon className={classes.pickerIcon} /></InputAdornment>
        }}
        aria-owns={monthPickerAnchorEl ? 'month-picker' : null}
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
        anchorEl={monthPickerAnchorEl}
        year={parsedDate && parsedDate.getFullYear()}
        month={parsedDate && parsedDate.getMonth() + 1}
        onClose={onMonthPickerClose}
        onSet={onSet}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center'
        }}
      />
    </React.Fragment>
  );
}

export default compose(
  withStyles(styles),
  injectIntl
)(MonthField);
