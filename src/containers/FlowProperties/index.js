import React                  from 'react';
import PropTypes              from 'prop-types';
import { compose }            from 'recompose';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';

// Components
import Grid                             from '@material-ui/core/Grid';
import TextField                        from '@material-ui/core/TextField';
import Button                           from '@material-ui/core/Button';
import CircularProgress                 from '@material-ui/core/CircularProgress';
import { FormattedMessage, injectIntl } from 'react-intl';
import MenuItem                         from '@material-ui/core/MenuItem';
import Divider                          from '@material-ui/core/Divider';
import Typography                       from '@material-ui/core/Typography';
import Avatar                           from '@material-ui/core/Avatar';
import FSIcon                           from './icon-fs.png';
import HelpIcon                         from 'components/HelpIcon';

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2,
    backgroundColor: theme.palette.common.white
  }),
  content: {
    [theme.breakpoints.up('md')]: {
      maxWidth: 700
    }
  },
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
  },
  avatar: {
    backgroundColor: theme.standards.colors.gray[400]
  },
  icon: {
    width: 40,
    height: 40
  },
  divider: {
    margin: `${theme.spacing.unit}px 0`
  },
  fsLabel: {
    marginBottom: -theme.spacing.unit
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

  componentWillUnmount() {

    this.props.properties.reset();
  }


  toLocaleKey(prefix, key) {
    return `${prefix}${localeMapping[key] || key}`;
  }

  onChange = name => event => {
    let { target: { value } } = event;
    const model = this.props.properties;
    model[name] = value;

    // reset fs mapping if any relevant parameters are changed
    if (['type','cashFlow'].includes(name)) {
      model.profitLoss = 'none';
      model.profitLossSubcategory = '';
      model.balanceSheet = 'retained-earnings';
      model.balanceSheetSubcategory = '';
    }
    if (['profitLoss'].includes(name)) {
      model.profitLossSubcategory = '';
      model.balanceSheetSubcategory = '';
    }
    if (['balanceSheet'].includes(name)) {
      model.profitLoss = 'none';
      model.profitLossSubcategory = '';
      model.balanceSheetSubcategory = '';
    }

  };

  onSave = () => {
    const { properties } = this.props;
    properties.submit();
    this.props.flowStore.updateById(properties.id, properties.model);
  };

  onReset = () => {
    this.props.properties.reset();
  };

  filterPLCategories = (option) => {
    const { properties } = this.props;
    return option.flowType.split(',').includes(properties.type)
      && (!option.cashFlow || option.cashFlow.split(',').includes(properties.cashFlow))
      && (!option.balanceSheet || option.balanceSheet.split(',').includes(properties.balanceSheet));
  };

  filterProfitLossSubcategories = (option) => {
    const { properties } = this.props;
    return option.flowType.split(',').includes(properties.type)
      && (!option.cashFlow || option.cashFlow.split(',').includes(properties.cashFlow))
      && (!option.profitLoss || option.profitLoss.split(',').includes(properties.profitLoss))
      && option.balanceSheet === properties.balanceSheet;
  };

  filterBSSubcategories = (option) => {
    const { properties } = this.props;
    return option.selectable && option.flowType.split(',').includes(properties.type)
      && (!option.cashFlow || option.cashFlow.split(',').includes(properties.cashFlow))
      && (!option.profitLoss || option.profitLoss.split(',').includes(properties.profitLoss))
      && option.balanceSheet === properties.balanceSheet;
  };

  render() {

    const { classes, properties, updating, intl, flowStore } = this.props;

    const disableEdit = properties.source === 'preset';
    const plOptions = flowStore.profitLossOptions.filter(this.filterPLCategories);
    const plSubOptions = flowStore.profitLossSubcategoryOptions.filter(this.filterProfitLossSubcategories);
    const bsSubOptions = flowStore.balanceSheetSubcategoryOptions.filter(this.filterBSSubcategories);

    return (
      <React.Fragment>
        <div className={classes.root}>
          <Grid container spacing={24} className={classes.content}>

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

            <Grid item>

              <div className={classes.divider}/>

              <Grid container spacing={24} alignItems="flex-end">

                {/*Row 1*/}
                <Grid item xs={12} className={classes.fsLabel}>
                  <Typography variant="display1">
                    <FormattedMessage id="flows.common.cashFlow.label" />
                    <HelpIcon placement="right" text={<FormattedMessage id="flows.common.cashFlow.definition" />} />
                  </Typography>
                </Grid>
                <Grid item xs={12}>
                  <Grid container spacing={8} alignItems="flex-end" wrap="nowrap">
                    <Grid item>
                      <Avatar aria-label="Financial Statement Configuration" className={classes.avatar}>
                        <img src={FSIcon} className={classes.icon}/>
                      </Avatar>
                    </Grid>
                    <Grid item xs={11} sm={5}>
                      <TextField
                        fullWidth
                        select
                        margin="none"
                        label={<FormattedMessage id="flows.common.category.label" />}
                        placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
                        InputLabelProps={{ shrink: true }}
                        disabled={disableEdit}
                        value={ properties.cashFlow || '' }
                        onChange={this.onChange('cashFlow')}
                      >
                        {flowStore.cashFlowOptions.map((option) => (
                          <MenuItem key={`cash-flow-option-${option}`} value={option}><FormattedMessage id={this.toLocaleKey('flows.common.cashFlow.', option)} /></MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                  </Grid>
                </Grid>

                {/*Row 3*/}
                <Grid item xs={12} className={classes.fsLabel}>
                  <Typography variant="display1">
                    <FormattedMessage id="flows.common.balanceSheet.label" />
                    <HelpIcon placement="right" text={<FormattedMessage id="flows.common.balanceSheet.definition" />} />
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Grid container spacing={8} alignItems="flex-end" wrap="nowrap">
                    <Grid item>
                      <Avatar aria-label="Financial Statement Configuration" className={classes.avatar}>
                        <img src={FSIcon} className={classes.icon}/>
                      </Avatar>
                    </Grid>
                    <Grid item xs>

                      <TextField
                        fullWidth
                        select
                        margin="none"
                        label={<FormattedMessage id="flows.common.category.label" />}
                        placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
                        InputLabelProps={{ shrink: true }}
                        disabled={disableEdit}
                        value={ properties.balanceSheet || '' }
                        onChange={this.onChange('balanceSheet')}
                      >
                        {flowStore.balanceSheetOptions.map((option) => (
                          <MenuItem key={`bs-option-${option}`} value={option}><FormattedMessage id={this.toLocaleKey('flows.common.balanceSheet.', option)} /></MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                  </Grid>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    select
                    margin="none"
                    label={<FormattedMessage id="flows.common.subcategory.label" />}
                    placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
                    SelectProps={{ displayEmpty: true }}
                    InputLabelProps={{ shrink: true }}
                    disabled={disableEdit || !bsSubOptions.length }
                    value={ properties.balanceSheetSubcategory || '' }
                    onChange={this.onChange('balanceSheetSubcategory')}
                  >
                    { bsSubOptions.length > 0 &&
                    bsSubOptions.map((option) => (
                      <MenuItem key={`bs-cat-option-${option.id}`} value={option.id}>{option.name}</MenuItem>
                    ))}

                    { !bsSubOptions.length &&
                    <MenuItem value="">
                      <em><FormattedMessage id="flows.addFlow.settings.noOptions" /></em>
                    </MenuItem>
                    }
                  </TextField>
                </Grid>

                {/*Row 2*/}
                <Grid item xs={12} className={classes.fsLabel}>
                  <Typography variant="display1">
                    <FormattedMessage id="flows.common.profitLoss.label" />
                    <HelpIcon placement="right" text={<FormattedMessage id="flows.common.profitLoss.definition" />} />
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Grid container spacing={8} alignItems="flex-end" wrap="nowrap">
                    <Grid item>
                      <Avatar aria-label="Financial Statement Configuration" className={classes.avatar}>
                        <img src={FSIcon} className={classes.icon}/>
                      </Avatar>
                    </Grid>
                    <Grid item xs>
                      <TextField
                        fullWidth
                        select
                        margin="none"
                        label={<FormattedMessage id="flows.common.category.label" />}
                        placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
                        InputLabelProps={{ shrink: true }}
                        disabled={disableEdit}
                        value={ properties.profitLoss || '' }
                        onChange={this.onChange('profitLoss')}
                      >
                        {plOptions.map((option) => (
                          <MenuItem key={`profit-loss-option-${option.id}`} value={option.id}>{option.name}</MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                  </Grid>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    select
                    margin="none"
                    label={<FormattedMessage id="flows.common.subcategory.label" />}
                    placeholder={intl.formatMessage({ id: 'common.instructions.selectOption'})}
                    SelectProps={{ displayEmpty: true }}
                    InputLabelProps={{ shrink: true }}
                    disabled={disableEdit || !plSubOptions.length}
                    value={ properties.profitLossSubcategory || '' }
                    onChange={this.onChange('profitLossSubcategory')}
                  >
                    { plSubOptions.length > 0 &&
                    plSubOptions.map((option) => (
                      <MenuItem key={`profit-loss-cat-option-${option.id}`} value={option.id}>{option.name}</MenuItem>
                    ))}
                    { !plSubOptions.length &&
                    <MenuItem value="">
                      <em><FormattedMessage id="flows.addFlow.settings.noOptions" /></em>
                    </MenuItem>
                    }
                  </TextField>
                </Grid>

              </Grid>
            </Grid>

            <Grid item xs={12} className={classes.actionBar}>
              <Button color="primary" onClick={this.onReset} className={classes.button} disabled={!properties.isDirty}>
                <FormattedMessage id="common.actions.reset" />
              </Button>
              <Button variant="contained" color="primary" onClick={this.onSave} className={classes.button} disabled={!properties.isDirty}>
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
