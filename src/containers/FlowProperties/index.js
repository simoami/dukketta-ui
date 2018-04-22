import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from 'material-ui/styles';

// Components
import Grid                                from 'material-ui/Grid';
import { InputAdornment }                  from 'material-ui/Input';
import { FormLabel, FormControl }          from 'material-ui/Form';
import TextField                           from 'material-ui/TextField';
import Button                              from 'material-ui/Button';
import Typography                          from 'material-ui/Typography';
import { CircularProgress }                from 'material-ui/Progress';
import { FormattedMessage, injectIntl }    from 'react-intl';
import FlowLabel                           from 'components/FlowLabel';
import { MenuItem  }                       from 'material-ui/Menu';

// Balance Sheet
const balanceSheetOptions = ['assets', 'liabilities', 'equity', 'retained-earnings'];

// Profit & Loss
const profitLossOptions = ['direct', 'indirect','other', 'taxes', 'after-tax', 'dividends'];

// Statement of Cash Flow
const cashFlowOptions = ['operating', 'investing', 'financing'];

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

const localeMapping = {
  'retained-earnings': 'retainedEarnings',
  'after-tax': 'afterTax'
};

const mapStateToProps = stores => ({
  item: stores.flowStore.viewModel,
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

  toLocaleKey(prefix, key) {
    return `${prefix}${localeMapping[key] || key}`;
  }

  onChange = name => event => {
    const { target: { value } } = event;
    this.props.item[name] = value;
    this.isValid(name);
  };

  isValid = (name) => {
    let unitPriceError;
    let initialQuantityError;
    let assetUsefulLifeError;

    const value = this.props.item[name];
    if (name === 'unitPrice') {
      if (!String(value).length) {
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

  onSave = () => {
    const { item } = this.props;
    item.submit();
    this.props.flowStore.updateById(item.id, item.model);
  };

  onReset = () => {
    this.props.item.reset();
  };


  render() {

    const {
      // unitPriceError,
      // initialQuantityError,
      assetUsefulLifeError
    } = this.state;

    const { classes, item, updating, intl } = this.props;

    return (
      <div className={classes.root}>
        <Grid container spacing={24}>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              autoFocus
              margin="none"
              label={<FormattedMessage id="common.labels.name" />}
              placeholder={intl.formatMessage({ id: 'common.instructions.provideName'})}
              value={ item.name || '' }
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
              value={ item.description || '' }
              onChange={this.onChange('description')}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <FormControl>
              <FormLabel><FormattedMessage id="flows.common.type.label" /></FormLabel>
              <FlowLabel type={item.type}><FormattedMessage id={`flows.common.type.${item.type}`} /></FlowLabel>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              select
              margin="none"
              label={<FormattedMessage id="flows.common.cashFlow.label" />}
              placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
              InputLabelProps={{ shrink: true }}
              value={ item.cashFlow || '' }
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
              label={<FormattedMessage id="flows.common.profitLoss.label" />}
              placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
              InputLabelProps={{ shrink: true }}
              value={ item.profitLoss || '' }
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
              label={<FormattedMessage id="flows.common.balanceSheet.label" />}
              placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
              InputLabelProps={{ shrink: true }}
              value={ item.balanceSheet || '' }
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
              label={<FormattedMessage id="flows.common.unitPrice.label" />}
              InputLabelProps={{ shrink: true }}
              InputProps={{
                endAdornment: <InputAdornment position="end" disableTypography><Typography variant="caption">USD</Typography></InputAdornment>
              }}
              value={String(item.unitPrice) || ''}
              onChange={this.onChange('unitPrice')}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type="number"
              margin="none"
              disabled={!(item.balanceSheet === 'assets' && item.cashFlow === 'investing' && item.profitLoss === 'indirect')}
              label={<FormattedMessage id="flows.common.assetUsefulLife.label" />}
              InputLabelProps={{ shrink: true }}
              InputProps={{
                endAdornment: <InputAdornment position="end" disableTypography><Typography variant="caption">months</Typography></InputAdornment>
              }}
              helperText={assetUsefulLifeError}
              error={!!assetUsefulLifeError}
              value={String(item.assetUsefulLife) || ''}
              onChange={this.onChange('assetUsefulLife')}
            />
          </Grid>
          
          <Grid item xs={12} className={classes.actionBar}>
            <Button color="primary" onClick={this.onReset} className={classes.button} disabled={!item.isDirty}>
              <FormattedMessage id="common.actions.reset" />
            </Button>
            <Button variant="raised" color="primary" onClick={this.onSave} className={classes.button} disabled={!item.isDirty}>
              {!updating ? <FormattedMessage id="common.actions.save" /> : <CircularProgress size={24} className={classes.buttonProgress} />}
            </Button>
            {/*<Button color="primary" onClick={this.onSave} className={classes.button} disabled={!item.isDirty}>*/}
              {/*{!updating ? (<FormattedMessage id="common.actions.saveContinue" defaultMessage="Save & Continue" />) : <CircularProgress size={24} className={classes.buttonProgress} />}*/}
            {/*</Button>*/}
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

export default withStyles(styles)(injectIntl(FlowProperties));
