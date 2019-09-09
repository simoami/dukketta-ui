import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'recompose';
import classnames from 'classnames';
import { inject } from 'mobx-react';
import { injectIntl } from 'react-intl';
import { withStyles } from '@material-ui/core/styles';

// Components
import Grid from '@material-ui/core/Grid';
import TextField from '@material-ui/core/TextField';
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogContent from '@material-ui/core/DialogContent';
import DialogActions from '@material-ui/core/DialogActions';
import DialogTitle from '@material-ui/core/DialogTitle';
import Typography from '@material-ui/core/Typography';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Input from '@material-ui/core/Input';
import InputAdornment from '@material-ui/core/InputAdornment';
import Checkbox from '@material-ui/core/Checkbox';
import Radio from '@material-ui/core/Radio';
import RadioGroup from '@material-ui/core/RadioGroup';
import MenuItem from '@material-ui/core/MenuItem';
import Divider from '@material-ui/core/Divider';
import Table, { TableColumn } from 'components/Table';
import BulletLabel from 'components/BulletLabel';

const styles = theme => ({
  row: {},
  input: {
    width: 30,
    marginLeft: theme.spacing(1),
    marginRight: theme.spacing(1)
  },
  inputUnit: {
    width: 80
  },
  inputFirst: {
    marginLeft: 0
  },
  gridItem: {
    ...theme.typography.body2,
    lineHeight: '26px',
    marginTop: theme.spacing(1 / 2),
    marginBottom: theme.spacing(1 / 2)
  },
  divider: {
    width: '100%'
  },
  radioRow: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1 / 2)
  }
});

const mapStateToProps = stores => ({
  generateSchedule: stores.flowPricingStore.generateSchedule
});
@inject(mapStateToProps)
class AutofillPricingDialog extends React.PureComponent {
  initialState = {
    startMonth: 1,
    startYear: 1,
    paymentFrequency: 1,
    paymentRepeatType: 'payments',
    totalPayments: 1,
    totalYears: 1,
    totalAmount: 0,
    preserveDecimals: true,
    open: false
  };

  state = this.initialState;

  previewRows = [];

  static getDerivedStateFromProps(nextProps, prevState) {
    const open = !!(prevState && prevState.open);
    if (nextProps.open && !open) {
      return {
        totalAmount: nextProps.totalAmount,
        open: nextProps.open
      };
    }
    if (nextProps.open != open) {
      return {
        open: nextProps.open
      };
    }
    return null;
  }

  onClose = () => {
    this.props.onClose();
  };

  onConfirm = () => {
    this.props.onConfirm(this.getSchedule());
    this.onClose();
  };

  onChange = name => (event, checked) => {
    let {
      target: { value }
    } = event;
    if (name === 'totalAmount') {
      value = parseFloat(value) || value || '';
    }
    if (name === 'preserveDecimals') {
      value = checked;
    }
    this.setState({
      [name]: value
    });
    if (this.isValid()) {
      this.generatePreview();
    }
  };

  isValid = () => {
    return true;
  };

  getSchedule = () => {
    const {
      startMonth,
      startYear,
      paymentFrequency,
      paymentRepeatType,
      totalPayments,
      preserveDecimals,
      totalYears,
      totalAmount
    } = this.state;
    const start = startMonth - 1 + (startYear - 1) * 12;
    const paymentLength =
      paymentRepeatType === 'payments'
        ? paymentFrequency * totalPayments
        : totalYears * 12;
    return this.props.generateSchedule(
      start,
      paymentLength,
      paymentFrequency,
      totalAmount,
      preserveDecimals
    );
  };

  generatePreview = () => {
    this.previewRows = this.getSchedule()
      .map((v, index) => {
        return {
          period: index,
          amount: v
        };
      })
      .filter(d => d.amount > 0);
    return this.previewRows;
  };

  rowGetter = i => {
    return this.previewRows[i];
  };

  periodRenderer = params => {
    const month = (params.value % 12) + 1;
    const year = Math.ceil((params.value + 1) / 12);

    return <Typography variant="caption">{`Y${year} M${month}`}</Typography>;
  };

  amountRenderer = params => {
    return this.props.intl.formatNumber(params.value, { format: 'currency' });
  };

  render() {
    const { classes, open } = this.props;
    const {
      startMonth,
      startYear,
      paymentFrequency,
      paymentRepeatType,
      totalPayments,
      preserveDecimals,
      totalYears,
      totalAmount
    } = this.state;
    this.generatePreview();
    const rowCount = this.previewRows.length;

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
          <Grid container spacing={3}>
            <Grid item xs={12} className={classes.gridItem}>
              <Typography variant="body1">
                Use the autofill tool to split down a payment over a custom
                period. The last payment is adjusted to match the total amount.
              </Typography>
            </Grid>
            <Grid item xs={12} sm={5} className={classes.gridItem}>
              <BulletLabel number={1}>Payment Starts</BulletLabel>
            </Grid>
            <Grid item xs={12} sm={7} className={classes.gridItem}>
              <TextField
                select
                margin="none"
                value={startMonth}
                onChange={this.onChange('startMonth')}
              >
                {[...new Array(12)].map((e, i) => (
                  <MenuItem key={i + 1} value={i + 1}>{`Month ${i +
                    1}`}</MenuItem>
                ))}
              </TextField>
              {' of '}
              <TextField
                select
                margin="none"
                value={startYear}
                onChange={this.onChange('startYear')}
              >
                {[...new Array(30)].map((e, i) => (
                  <MenuItem key={i + 1} value={i + 1}>{`Year ${i +
                    1}`}</MenuItem>
                ))}
              </TextField>
            </Grid>

            <Divider className={classes.divider} />

            <Grid item xs={12} sm={5} className={classes.gridItem}>
              <BulletLabel number={2}>Payment Breakdown</BulletLabel>
            </Grid>
            <Grid item xs={12} sm={7} className={classes.gridItem}>
              <div>
                {'Make a payment '}
                <TextField
                  select
                  margin="none"
                  value={paymentFrequency}
                  onChange={this.onChange('paymentFrequency')}
                >
                  <MenuItem key={1} value={1}>
                    {'every month'}
                  </MenuItem>
                  {[...new Array(5)].map((e, i) => (
                    <MenuItem key={i + 2} value={i + 2}>{`every ${i +
                      2} months`}</MenuItem>
                  ))}
                  <MenuItem key={12} value={12}>
                    {'once a year'}
                  </MenuItem>
                </TextField>
              </div>
              <div>
                <RadioGroup
                  aria-label="payment-breakdown-type"
                  className={classes.group}
                  value={paymentRepeatType}
                  onChange={this.onChange('paymentRepeatType')}
                >
                  <FormControlLabel
                    className={classes.radioRow}
                    value="payments"
                    control={<Radio />}
                    label={
                      <span>
                        {'Repeat over'}
                        <Input
                          className={classes.input}
                          value={totalPayments}
                          onChange={this.onChange('totalPayments')}
                        />
                        {'payment(s)'}
                      </span>
                    }
                  />
                  <FormControlLabel
                    className={classes.radioRow}
                    value="years"
                    control={<Radio />}
                    label={
                      <span>
                        {'Repeat over'}
                        <Input
                          className={classes.input}
                          value={totalYears}
                          onChange={this.onChange('totalYears')}
                        />
                        {'year(s)'}
                      </span>
                    }
                  />
                </RadioGroup>
                <FormControlLabel
                  className={classes.radioRow}
                  value="preserveDecimals"
                  control={
                    <Checkbox
                      checked={preserveDecimals}
                      onChange={this.onChange('preserveDecimals')}
                    />
                  }
                  label="Preserve Decimals"
                />
              </div>
            </Grid>

            <Divider className={classes.divider} />

            <Grid item xs={12} sm={5} className={classes.gridItem}>
              <BulletLabel number={3}>Total Amount</BulletLabel>
            </Grid>
            <Grid item xs={12} sm={7} className={classes.gridItem}>
              <TextField
                className={classnames(
                  classes.input,
                  classes.inputUnit,
                  classes.inputFirst
                )}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end" disableTypography>
                      <Typography variant="caption">USD</Typography>
                    </InputAdornment>
                  )
                }}
                value={totalAmount}
                onChange={this.onChange('totalAmount')}
              />
            </Grid>

            <Divider className={classes.divider} />

            <Grid item xs={12} sm={5}>
              <BulletLabel number={4}>Schedule Preview</BulletLabel>
            </Grid>

            <Grid item xs={12} sm={7}>
              <Table
                // binding to array properties
                rowGetter={this.rowGetter}
                rowCount={rowCount}
                rowHeight={28}
                headerHeight={26}
                height={120}
                emptyRowsView={EmptyRowsView}
                onRowUpdated={this.onTableRowUpdated}
              >
                <TableColumn
                  key="period"
                  headerName="SCHEDULE"
                  width={140}
                  cellRenderer={this.periodRenderer}
                />
                <TableColumn
                  key="amount"
                  headerName="AMOUNT"
                  width={140}
                  cellRenderer={this.amountRenderer}
                />
              </Table>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={this.onClose} color="primary">
            Cancel
          </Button>
          <Button
            onClick={this.onConfirm}
            color="primary"
            disabled={this.state.totalAmount == 0}
          >
            Apply
          </Button>
        </DialogActions>
      </Dialog>
    );
  }
}

import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';

class EmptyRowsView extends React.Component {
  render() {
    return (
      <ListItem>
        <ListItemText secondary="Set the total amount to show a preview." />
      </ListItem>
    );
  }
}

AutofillPricingDialog.propTypes = {
  classes: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  totalAmount: PropTypes.number,
  onConfirm: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired
};

AutofillPricingDialog.defaultProps = {
  open: false
};

export default compose(
  withStyles(styles),
  injectIntl
)(AutofillPricingDialog);
