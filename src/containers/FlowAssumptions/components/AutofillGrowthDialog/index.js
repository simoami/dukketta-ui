import React                            from 'react';
import PropTypes                        from 'prop-types';
import { compose }                      from 'recompose';
import { inject }                       from 'mobx-react';
import { injectIntl }                   from 'react-intl';
import { withStyles }                   from '@material-ui/core/styles';

// Components
import Grid                             from '@material-ui/core/Grid';
// import TextField                        from '@material-ui/core/TextField';
import Button                           from '@material-ui/core/Button';
import Dialog                           from '@material-ui/core/Dialog'
import DialogContent                    from '@material-ui/core/DialogContent';
import DialogActions                    from '@material-ui/core/DialogActions';
import DialogTitle                      from '@material-ui/core/DialogTitle';
import Typography                       from '@material-ui/core/Typography';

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


@inject('flowForecastingStore')
class AutofillGrowthDialog extends React.PureComponent {

  initialState = {
    preserveDecimals: true,
    open: false
  };

  state = this.initialState;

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
    const someValue = [1,2,3,4,6,5];
    this.props.onConfirm(someValue);
    this.onClose();
  };

  onChange = name => (event, checked) => {

    let { target: { value } } = event;
    if (name === 'totalAmount') {
      value = parseFloat(value) || value || '';
    }
    if (name === 'preserveDecimals') {
      value = checked;
    }
    this.setState({
      [name]: value
    });
  };

  isValid = () => {
    return true;
  };

  periodRenderer = (params) => {
    const month = (params.value % 12 + 1);
    const year = Math.ceil((params.value + 1) / 12);

    return <Typography variant="caption">{`Y${year} M${month}`}</Typography>;
  };

  amountRenderer = (params) => {

    return this.props.intl.formatNumber(params.value, { format: 'currency'});
  };

  render() {

    const {classes, open} = this.props;

    return (
      <Dialog
        open={!!open}
        onClose={this.onClose}
        disableAutoFocus={true}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle>Growth Autofill</DialogTitle>
        <DialogContent>
          <Grid container spacing={24}>

            <Grid item xs={12} className={classes.gridItem}>
              <Typography variant="body1">
                Use the autofill tool to apply growth over a period.
              </Typography>
            </Grid>
            <Grid item xs={12} className={classes.gridItem}>
              TBD
            </Grid>

          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={this.onClose} color="primary">Cancel</Button>
          <Button onClick={this.onConfirm} color="primary">Apply</Button>
        </DialogActions>
      </Dialog>

    );

  }
}

AutofillGrowthDialog.propTypes = {
  classes: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  totalAmount: PropTypes.number,
  onConfirm: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired
};

AutofillGrowthDialog.defaultProps = {
  open: false
};

export default compose(
  withStyles(styles),
  injectIntl
)(AutofillGrowthDialog);
