import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from 'material-ui/styles';

// Components
import { FormattedMessage, FormattedNumber } from 'react-intl';
import Grid                   from 'material-ui/Grid';
import Typography             from 'material-ui/Typography';
import Divider                from 'material-ui/Divider';
import { FormLabel }          from 'material-ui/Form';
import FlowLabel              from 'components/FlowLabel';

const styles = () => ({
  predefinedFlow: {
    display: 'flex',
    alignItems: 'center'
  },
  divider: {
    width: '100%'
  }
});

const localeMapping = {
  'retained-earnings': 'retainedEarnings'
};

class FlowSummary extends React.Component {

  toLocaleKey(prefix, key) {
    return `${prefix}${localeMapping[key] || key}`;
  }

  render() {

    const { classes, data, assembly } = this.props;

    return (
      <Grid container spacing={24}>
        {data.template === 'predefined' &&
          <React.Fragment>
            <Grid item xs={12}>
              <FormLabel>From Predefined Flow</FormLabel>
              <Typography className={classes.predefinedFlow}>
                {data.selectedPreset.getPath().map(n => n.model.title).slice(1, -1).join(' > ')} >
                <FlowLabel type={data.selectedPreset.model.type}>{data.selectedPreset.model.title}</FlowLabel>
              </Typography>
            </Grid>
            <Divider className={classes.divider}/>
          </React.Fragment>
        }
        <Grid item xs={12} md={6}>
          <FormLabel>Name</FormLabel>
          <FlowLabel type={data.type}>{data.name || '-'}</FlowLabel>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormLabel>Summary</FormLabel>
          <Typography>{data.description || '-'}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormLabel><FormattedMessage id="flows.common.cashFlow.label" /></FormLabel>
          <Typography><FormattedMessage id={`flows.common.cashFlow.${data.cashFlow}`} /></Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormLabel><FormattedMessage id="flows.common.profitLoss.label" /></FormLabel>
          <Typography><FormattedMessage id={`flows.common.profitLoss.${data.profitLoss}`} /></Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormLabel><FormattedMessage id="flows.common.balanceSheet.label" /></FormLabel>
          <Typography><FormattedMessage id={this.toLocaleKey('flows.common.balanceSheet.', data.balanceSheet)} /></Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormLabel><FormattedMessage id="flows.common.unitPrice.label" /></FormLabel>
          <Typography><FormattedNumber format="currency" value={data.unitPrice || 0} /></Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormLabel><FormattedMessage id="flows.common.assetUsefulLife.label" /></FormLabel>
          <Typography><FormattedMessage id="flows.common.assetUsefulLife.value"
                                        values={{months: data.assetUsefulLife || 0 }} /></Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormLabel>Assembly</FormLabel>
          <Typography>{assembly || '-'}</Typography>
        </Grid>
      </Grid>
    )
  }

}

FlowSummary.propTypes = {
  classes: PropTypes.object.isRequired,
  data: PropTypes.object.isRequired,
  assembly: PropTypes.string.isRequired
};

export default withStyles(styles)(FlowSummary);
