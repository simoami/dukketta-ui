import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from 'material-ui/styles';

// Components
import Grid                                   from 'material-ui/Grid';
import Input, { InputLabel, InputAdornment }  from 'material-ui/Input';
import { FormControl }        from 'material-ui/Form';
import TextField                              from 'material-ui/TextField';
import Button                                 from 'material-ui/Button';
import Typography                             from 'material-ui/Typography';
import { CircularProgress }                   from 'material-ui/Progress';
import { FormattedMessage }                    from 'react-intl';

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2,
    maxWidth: 700
  }),
  field: {
    width: 150
  },
  button: {
    marginRight: theme.spacing.unit
  },
  actionBar: {
    marginTop: theme.spacing.unit
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  }
});

const mapStateToProps = stores => ({
  flowStore: stores.flowStore,
  updating: stores.flowStore.updating,
  error: stores.flowStore.error
});

@inject(mapStateToProps)
@observer
class FlowProperties extends React.Component {

  state = {
    unitPrice: 0,
    unitPriceError: null,
    initialQuantity: 0,
    initialQuantityError: null,
    assetUsefulLife: 0,
    assetUsefulLifeError: null
  };

  handleChange = name => event => {
    const {
      value
    } = event.target;
    this.setState({
      [name]: value
    });
    this.isValid(name);
  };

  isValid = (name) => {
    let unitPriceError;
    let initialQuantityError;
    let assetUsefulLifeError;

    const value = this.state[name];
    if (name === 'unitPrice') {
      if (!value.length) {
        unitPriceError = 'Unit Price is required';
      }
    }
    if (name === 'initialQuantity') {
      if (!value) {
        initialQuantityError = 'Initial Quantity is required';
      }
    }
    if (name === 'assetUsefulLife') {
      if (!value) {
        assetUsefulLifeError = 'Asset Useful Life is required';
      }
    }
    this.setState({
      unitPriceError,
      initialQuantityError,
      assetUsefulLifeError
    });
    return !unitPriceError && !initialQuantityError && !assetUsefulLifeError;
  };

  onReadOnlyClick(event) {
    event.target.blur();
  }

  render() {

    const {
      unitPrice,
      unitPriceError,
      initialQuantity,
      initialQuantityError,
      assetUsefulLife,
      assetUsefulLifeError
    } = this.state;

    const { classes, updating } = this.props;

    return (
      <div className={classes.root}>
        <Grid container spacing={24}>
          <Grid item xs={12}>
            <FormControl className={classes.field}>
              <InputLabel htmlFor="category"><FormattedMessage id="flows.properties.category" /></InputLabel>
              <Input
                id="category"
                value="Retained Earnings"
                readOnly
                disableUnderline
                onClick={this.onReadOnlyClick}
              />
            </FormControl>
          </Grid>
          <Grid item>
            <TextField
              className={classes.field}
              label={<FormattedMessage id="flows.properties.unitPrice" defaultMessage="Unit Price" />}
              id="unit-price"
              type="number"
              value={String(unitPrice) || ''}
              helperText={unitPriceError}
              error={!!unitPriceError}
              onChange={this.handleChange('unitPrice')}
              InputProps={{
                endAdornment: <InputAdornment position="end" disableTypography><Typography variant="caption">USD</Typography></InputAdornment>
              }}
            />
          </Grid>
          <Grid item>
            <TextField
              className={classes.field}
              label={<FormattedMessage id="flows.properties.initialQuantity" defaultMessage="Initial Quantity" />}
              id="initialQuantity"
              type="number"
              value={String(initialQuantity) || ''}
              helperText={initialQuantityError}
              error={!!initialQuantityError}
              onChange={this.handleChange('initialQuantity')}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item>
            <TextField
              className={classes.field}
              label={<FormattedMessage id="flows.properties.assetUsefulLife" defaultMessage="Asset Useful Life" />}
              id="assetUsefulLife"
              type="number"
              value={String(assetUsefulLife) || ''}
              helperText={assetUsefulLifeError}
              error={!!assetUsefulLifeError}
              onChange={this.handleChange('assetUsefulLife')}
              InputLabelProps={{ shrink: true }}
              InputProps={{
                endAdornment: <InputAdornment position="end" disableTypography><Typography variant="caption"><FormattedMessage id="flows.properties.months" defaultMessage="months" /></Typography></InputAdornment>
              }}
            />
          </Grid>
          <Grid item xs={12} className={classes.actionBar}>
            <Button variant="raised" color="primary" onClick={this.onSave} className={classes.button}>
              {!updating ? <FormattedMessage id="flows.properties.save" defaultMessage="Save" /> : <CircularProgress size={24} className={classes.buttonProgress} />}
            </Button>
            <Button color="primary" onClick={this.onSave} className={classes.button}>
              {!updating ? (<FormattedMessage id="flows.properties.saveContinue" defaultMessage="Save & Continue" />) : <CircularProgress size={24} className={classes.buttonProgress} />}
            </Button>
          </Grid>
        </Grid>
      </div>
    );
  }
}

FlowProperties.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string
};

export default withStyles(styles)(FlowProperties);
