import React                  from 'react';
import PropTypes              from 'prop-types';
import { compose }            from 'recompose';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';

// Components
import Grid                                from '@material-ui/core/Grid';
import InputAdornment                      from '@material-ui/core/InputAdornment';
import TextField                           from '@material-ui/core/TextField';
import Button                              from '@material-ui/core/Button';
import Typography                          from '@material-ui/core/Typography';
import CircularProgress                    from '@material-ui/core/CircularProgress';
import { FormattedMessage, injectIntl }    from 'react-intl';
import MenuItem                            from '@material-ui/core/MenuItem';
import Divider                    from '@material-ui/core/Divider';

// Balance Sheet
const balanceSheetOptions = ['assets', 'liabilities', 'equity', 'retained-earnings'];

// Profit & Loss
const profitLossOptions = ['direct', 'indirect', 'interest', 'other', 'taxes', 'dividends', 'none'];

// Statement of Cash Flow
const cashFlowOptions = ['operating', 'investing', 'financing'];

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2,
    maxWidth: 700,
    backgroundColor: theme.palette.common.white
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
  labelControl: {
    marginTop: theme.spacing.unit * 2
  },
  buttonProgress: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  }
});

const localeMapping = {
  'retained-earnings': 'retainedEarnings'
};

const mapStateToProps = stores => ({
  properties: stores.flowStore.viewModel,
  flowStore: stores.flowStore,
  updating: stores.flowStore.updating,
  error: stores.flowStore.error
});

@inject(mapStateToProps)
@observer
class FlowProperties extends React.Component {

  state = {
    unitPriceError: null,
    initialQuantityError: null,
    assetUsefulLifeError: null
  };

  componentWillUnmount() {

    this.props.properties.reset();
  }


  toLocaleKey(prefix, key) {
    return `${prefix}${localeMapping[key] || key}`;
  }

  onChange = name => event => {
    let { target: { value } } = event;
    if (name === 'assetUsefulLife') {
      value = parseInt(value, 10);
    }
    this.props.properties[name] = value;
    this.isValid(name);
  };

  isValid = (name) => {
    let initialQuantityError;
    let assetUsefulLifeError;

    const value = this.props.properties[name];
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
      initialQuantityError,
      assetUsefulLifeError
    });
    return !initialQuantityError && !assetUsefulLifeError;
  };

  onSave = () => {
    const { properties } = this.props;
    properties.submit();
    this.props.flowStore.updateById(properties.id, properties.model);
  };

  onReset = () => {
    this.props.properties.reset();
  };


  render() {

    const {
      // initialQuantityError,
      assetUsefulLifeError
    } = this.state;

    const { classes, properties, updating, intl } = this.props;

    return (
      <React.Fragment>
        <div className={classes.root}>
          <Grid container spacing={24}>

            {/*<Grid item xs={12}>*/}
              {/*<FormControl>*/}
                {/*<InputLabel shrink={true}><FormattedMessage id="flows.common.type.label" /></InputLabel>*/}
                {/*<FlowLabel type={properties.type} className={classes.labelControl}>*/}
                  {/*<FormattedMessage id={`flows.common.type.${properties.type}`} />*/}
                {/*</FlowLabel>*/}
              {/*</FormControl>*/}
            {/*</Grid>*/}

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                autoFocus
                margin="none"
                label={<FormattedMessage id="common.labels.name" />}
                placeholder={intl.formatMessage({ id: 'common.instructions.provideName'})}
                value={ properties.name || '' }
                onChange={this.onChange('name')}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                multiline
                rowsMax={4}
                margin="none"
                label={<FormattedMessage id="common.labels.description" />}
                placeholder={intl.formatMessage({ id: 'common.instructions.provideDescription'})}
                // InputLabelProps={{ shrink: true }}
                value={ properties.description || '' }
                onChange={this.onChange('description')}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                margin="none"
                disabled={true}
                label={<FormattedMessage id="flows.common.cashFlow.label" />}
                placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
                InputLabelProps={{ shrink: true }}
                value={ properties.cashFlow || '' }
                onChange={this.onChange('cashFlow')}
              >
                {cashFlowOptions.map((option) => (
                  <MenuItem key={`type-option-${option}`} value={option}><FormattedMessage id={this.toLocaleKey('flows.common.cashFlow.', option)} /></MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                margin="none"
                disabled={true}
                label={<FormattedMessage id="flows.common.profitLoss.label" />}
                placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
                InputLabelProps={{ shrink: true }}
                value={ properties.profitLoss || '' }
                onChange={this.onChange('profitLoss')}
              >
                {profitLossOptions.map((option) => (
                  <MenuItem key={`profit-loss-option-${option}`} value={option}><FormattedMessage id={this.toLocaleKey('flows.common.profitLoss.', option)} /></MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                margin="none"
                disabled={true}
                label={<FormattedMessage id="flows.common.balanceSheet.label" />}
                placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
                InputLabelProps={{ shrink: true }}
                value={ properties.balanceSheet || '' }
                onChange={this.onChange('balanceSheet')}
              >
                {balanceSheetOptions.map((option) => (
                  <MenuItem key={`type-option-${option}`} value={option}><FormattedMessage id={this.toLocaleKey('flows.common.balanceSheet.', option)} /></MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                margin="none"
                disabled={!(properties.balanceSheet === 'assets' && properties.cashFlow === 'investing' && properties.profitLoss === 'indirect')}
                label={<FormattedMessage id="flows.common.assetUsefulLife.label" />}
                InputLabelProps={{ shrink: true }}
                InputProps={{
                  endAdornment: <InputAdornment position="end" disableTypography><Typography variant="caption">months</Typography></InputAdornment>
                }}
                helperText={assetUsefulLifeError}
                error={!!assetUsefulLifeError}
                value={String(properties.assetUsefulLife) || ''}
                onChange={this.onChange('assetUsefulLife')}
              />
            </Grid>

            <Grid item xs={12} className={classes.actionBar}>
              <Button color="primary" onClick={this.onReset} className={classes.button} disabled={!properties.isDirty}>
                <FormattedMessage id="common.actions.reset" />
              </Button>
              <Button variant="raised" color="primary" onClick={this.onSave} className={classes.button} disabled={!properties.isDirty}>
                {!updating ? <FormattedMessage id="common.actions.save" /> : <CircularProgress color="inherit" size={24} className={classes.buttonProgress} />}
              </Button>
              {/*<Button color="primary" onClick={this.onSave} className={classes.button} disabled={!properties.isDirty}>*/}
                {/*{!updating ? (<FormattedMessage id="common.actions.saveContinue" defaultMessage="Save & Continue" />) : <CircularProgress size={24} className={classes.buttonProgress} />}*/}
              {/*</Button>*/}
            </Grid>

          </Grid>
        </div>
        <Divider/>
      </React.Fragment>
    );
  }
}

FlowProperties.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string
};

export default compose(
  withStyles(styles),
  injectIntl
)(FlowProperties);
