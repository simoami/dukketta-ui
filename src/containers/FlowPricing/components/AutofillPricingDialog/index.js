import React                            from 'react';
import PropTypes                        from 'prop-types';
import { withStyles }                   from '@material-ui/core/styles';
import { classnames }                   from 'core/helpers/common';

// Components
import Grid                             from '@material-ui/core/Grid';
import TextField                        from '@material-ui/core/TextField';
import { injectIntl } from 'react-intl';
import Button from '@material-ui/core/Button';
import Dialog                           from '@material-ui/core/Dialog'
import DialogContent                    from '@material-ui/core/DialogContent';
import DialogActions                    from '@material-ui/core/DialogActions';
import DialogTitle                      from '@material-ui/core/DialogTitle';
import Typography                       from '@material-ui/core/Typography';
import FormControlLabel                 from '@material-ui/core/FormControlLabel';
import Input                            from '@material-ui/core/Input';
import InputAdornment                   from '@material-ui/core/InputAdornment';
import Radio                            from '@material-ui/core/Radio';
import RadioGroup                       from '@material-ui/core/RadioGroup';
import MenuItem                         from '@material-ui/core/MenuItem';
import BulletLabel                      from 'components/BulletLabel';
import Divider                          from '@material-ui/core/Divider';

const styles = theme => ({
  input: {
    width: 30,
    marginLeft: theme.spacing.unit,
    marginRight: theme.spacing.unit
  },
  inputUnit: {
    width: 80
  },
  inputFirst: {
    marginLeft: 0
  },
  gridItem: {
    marginTop: theme.spacing.unit / 2,
    marginBottom: theme.spacing.unit / 2
  },
  divider: {
    width: '100%'
  },
  radioRow: {
    marginTop: theme.spacing.unit,
    marginBottom: theme.spacing.unit / 2
  }
});

class AutofillPricingDialog extends React.PureComponent {

  state = {
    startMonth: 1,
    startYear: 1,
    paymentFrequency: 1,
    paymentRepeatType: 'payments',
    totalPayments: 1,
    totalYears: 1,
    totalAmount: 0
  };

  onClose = () => {
    this.props.onClose();
  };

  onConfirm = () => {
    this.props.onConfirm();
    this.onClose();
  };

  onChange = name => event => {

    let { target: { value } } = event;
    if (name === 'totalAmount') {
      value = parseFloat(value) || value || '';
    }

    this.setState({
      [name]: value
    });
    if (this.isValid()) {
      this.generatePreview();
    }
    // if (name === 'unitPrice') {
    //   value = parseFloat(value) || value || '';
    //   this.props.properties[name] = value;
    // }
    //this.isValid(name, value)
  };

  isValid = () => {
    return true;
  };

  generatePreview = () => {

    const { startMonth, startYear, paymentFrequency, paymentRepeatType, totalPayments, totalYears, totalAmount } = this.state;

    const start = startMonth - 1 + (startYear - 1) * 12;
    const paymentLength = (paymentRepeatType === 'payments' ? paymentFrequency * totalPayments : totalYears * 12);
    const totalLength = start + paymentLength;
    const schedule = this.getZeroArray(totalLength);

    const amount = Math.floor(totalAmount / (paymentLength / paymentFrequency) * 100) / 100;
    let cummulatedAmount = 0;
    for (let i = start; i < totalLength; i += paymentFrequency) {
      cummulatedAmount += amount;
      schedule[i] = amount;
    }
    // adjust the last payment
    if (cummulatedAmount !== totalAmount && schedule.length > 1) {
      const last = schedule.length - 1;
      schedule[last] = Math.floor((schedule[last] + totalAmount - cummulatedAmount) * 100) / 100;
    }

    return schedule;
  };

  getZeroArray(size) {
    return Array.apply(null, new Array(size)).map(Number.prototype.valueOf, 0);
  }

  render() {

    const {classes, open} = this.props;
    const { startMonth, startYear, paymentFrequency, paymentRepeatType, totalPayments, totalYears, totalAmount } = this.state;

    return (
      <Dialog
        open={!!open}
        onClose={this.onClose}
        disableAutoFocus={true}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle>Pricing Autofill</DialogTitle>
        <DialogContent>
          <Grid container spacing={24}>

            <Grid item xs={12} className={classes.gridItem}>
              <Typography variant="body1">
                Use the autofill tool to split down a payment over a custom period.
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6} className={classes.gridItem}>
              <BulletLabel number={1}>Payment Starts</BulletLabel>
            </Grid>
            <Grid item xs={12} sm={6} className={classes.gridItem}>
              <TextField
                select
                margin="none"
                value={startMonth}
                onChange={this.onChange('startMonth')}
              >
                { [...new Array(12)].map((e, i) => <MenuItem key={i+1} value={i+1}>{`Month ${i+1}`}</MenuItem>) }
              </TextField>
              {' of '}
              <TextField
                select
                margin="none"
                value={startYear}
                onChange={this.onChange('startYear')}
              >
                { [...new Array(30)].map((e, i) => <MenuItem key={i+1} value={i+1}>{`Year ${i+1}`}</MenuItem>) }
              </TextField>
            </Grid>

            <Divider className={classes.divider}/>

            <Grid item xs={12} sm={6} className={classes.gridItem}>
              <BulletLabel number={2}>Payment Breakdown</BulletLabel>
            </Grid>
            <Grid item xs={12} sm={6} className={classes.gridItem}>
              <div>
                {'Make a payment '}
                <TextField
                  select
                  margin="none"
                  value={paymentFrequency}
                  onChange={this.onChange('paymentFrequency')}
                >
                  <MenuItem key={1} value={1}>{'every month'}</MenuItem>
                  { [...new Array(10)].map((e, i) => <MenuItem key={i+2} value={i+2}>{`every ${i+2} months`}</MenuItem>) }
                  <MenuItem key={12} value={12}>{'once a year'}</MenuItem>
                </TextField>
              </div>
              <div>
                <RadioGroup
                  aria-label="payment-breakdown-type"
                  className={classes.group}
                  value={paymentRepeatType}
                  onChange={this.onChange('paymentRepeatType')}
                >
                  <FormControlLabel className={classes.radioRow} value="payments" control={<Radio />} label={
                    <span>
                      { 'Repeat over' }
                      <Input
                        className={classes.input}
                        value={totalPayments}
                        onChange={this.onChange('totalPayments')}
                      />
                      { 'payments' }
                    </span>
                  } />
                  <FormControlLabel className={classes.radioRow} value="years" control={<Radio />} label={
                    <span>
                      { 'Repeat over' }
                      <Input
                        className={classes.input}
                        value={totalYears}
                        onChange={this.onChange('totalYears')}
                      />
                      { 'year(s)'}
                    </span>
                  } />
                </RadioGroup>
              </div>
            </Grid>

            <Divider className={classes.divider}/>

            <Grid item xs={12} sm={6} className={classes.gridItem}>
              <BulletLabel number={3}>Total Amount</BulletLabel>
            </Grid>
            <Grid item xs={12} sm={6} className={classes.gridItem}>

              <TextField
                className={classnames(classes.input, classes.inputUnit, classes.inputFirst)}
                InputProps={{
                  endAdornment: <InputAdornment position="end" disableTypography><Typography variant="caption">USD</Typography></InputAdornment>
                }}
                value={totalAmount}
                onChange={this.onChange('totalAmount')}
              />
            </Grid>

            <Divider className={classes.divider}/>

            <Grid item xs={12}>
              <Typography variant="body1">Schedule Preview</Typography>
              { this.generatePreview().join(',') }
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={this.onClose} color="primary">Cancel</Button>
          <Button onClick={this.onConfirm} color="primary" autoFocus>Apply</Button>
        </DialogActions>
      </Dialog>

    );

  }
}

AutofillPricingDialog.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string,
  open: PropTypes.bool
};

AutofillPricingDialog.defaultProps = {
  open: false
};

export default withStyles(styles)(injectIntl(AutofillPricingDialog));
