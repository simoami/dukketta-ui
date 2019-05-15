import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';

// Components
import { FormattedMessage }   from 'react-intl';
import Grid                   from '@material-ui/core/Grid';
import Typography             from '@material-ui/core/Typography';
import Divider                from '@material-ui/core/Divider';
import FormLabel              from '@material-ui/core/FormLabel';
import FlowLabel              from 'components/FlowLabel';
import {compose} from 'recompose';
import {inject, observer} from 'mobx-react';

const styles = () => ({
  predefinedFlow: {
    display: 'flex',
    alignItems: 'center'
  },
  divider: {
    width: '100%'
  }
});

class FlowSummary extends React.Component {

  render() {

    const { classes, values, assemblies } = this.props;
    const { flow, template, selectedPreset } = values;

    const getSelectedAssemblyName = (id) => {
      const assembly = assemblies.find(a => a.id === id);
      return assembly ? assembly.name : '';
    };
    const assembly = getSelectedAssemblyName(flow.assemblyId);

    return (
      <Grid container spacing={24}>
        {template === 'predefined' &&
          <React.Fragment>
            <Grid item xs={12}>
              <FormLabel>From Preset</FormLabel>
              <Typography variant="body1" className={classes.predefinedFlow}>
                {/*{selectedPreset.getPath().map(n => n.model.title).slice(1, -1).join(' > ')} >*/}
                <FlowLabel type={selectedPreset.type}>{selectedPreset.title}</FlowLabel>
              </Typography>
            </Grid>
            <Divider className={classes.divider}/>
          </React.Fragment>
        }
        <Grid item xs={12} md={6}>
          <FormLabel>Name</FormLabel>
          <Typography variant="body1">
            <FlowLabel type={flow.type}>{flow.name || '–'}</FlowLabel>
          </Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormLabel>Description</FormLabel>
          <Typography variant="body1">{flow.description || '–'}</Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormLabel><FormattedMessage id="flows.common.cashFlow.label" /></FormLabel>
          <Typography variant="body1"><FormattedMessage id={`flows.common.cashFlow.${flow.cashFlow}`} /></Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormLabel><FormattedMessage id="flows.common.profitLoss.label" /></FormLabel>
          <Typography variant="body1"><FormattedMessage id={`flows.common.profitLoss.${flow.profitLoss}`} /></Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormLabel><FormattedMessage id="flows.common.balanceSheet.label" /></FormLabel>
          <Typography variant="body1"><FormattedMessage id={`flows.common.balanceSheet.${flow.balanceSheet}`} /></Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <FormLabel>Assembly</FormLabel>
          <Typography variant="body1">{assembly || '–'}</Typography>
        </Grid>
      </Grid>
    )
  }
}

FlowSummary.propTypes = {
  classes: PropTypes.object.isRequired,
  values: PropTypes.object.isRequired,
  assemblies: PropTypes.array.isRequired
};

const mapStateToProps = stores => ({
  assemblies: stores.assemblyStore.items
});

export default compose(
  inject(mapStateToProps),
  observer,
  withStyles(styles)
)(FlowSummary);
