import React from 'react';
import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/styles';

// Components
import { FormattedMessage } from 'react-intl';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import Divider from '@material-ui/core/Divider';
import FormLabel from '@material-ui/core/FormLabel';
import FlowLabel from 'components/FlowLabel';
import { compose } from 'recompose';
import { inject, Observer } from 'mobx-react';

const useStyles = makeStyles(() => ({
  predefinedFlow: {
    display: 'flex',
    alignItems: 'center'
  },
  divider: {
    width: '100%'
  }
}));

const FlowSummary = ({ values, groups }) => {
  const classes = useStyles();
  const { flow, template, selectedPreset } = values;
  const getSelectedGroupName = id => {
    const group = groups.find(a => a.id === id);
    return group ? group.name : '';
  };
  const group = getSelectedGroupName(flow.groupId);

  return (
    <Observer>
      {() => (
        <Grid container spacing={3}>
          {template === 'predefined' && (
            <React.Fragment>
              <Grid item xs={12}>
                <FormLabel>From Preset</FormLabel>
                <Typography variant="body1" className={classes.predefinedFlow}>
                  {/*{selectedPreset.getPath().map(n => n.model.title).slice(1, -1).join(' > ')} >*/}
                  <FlowLabel type={selectedPreset.type}>
                    {selectedPreset.title}
                  </FlowLabel>
                </Typography>
              </Grid>
              <Divider className={classes.divider} />
            </React.Fragment>
          )}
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
            <FormLabel>
              <FormattedMessage id="flows.common.cashFlow.label" />
            </FormLabel>
            <Typography variant="body1">
              <FormattedMessage id={`flows.common.cashFlow.${flow.cashFlow}`} />
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <FormLabel>
              <FormattedMessage id="flows.common.profitLoss.label" />
            </FormLabel>
            <Typography variant="body1">
              <FormattedMessage
                id={`flows.common.profitLoss.${flow.profitLoss}`}
              />
              {flow.profitLossSubcategory
                ? ` > ${flow.profitLossSubcategory}`
                : ''}
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <FormLabel>
              <FormattedMessage id="flows.common.balanceSheet.label" />
            </FormLabel>
            <Typography variant="body1">
              <FormattedMessage
                id={`flows.common.balanceSheet.${flow.balanceSheet}`}
              />
              {flow.balanceSheetSubcategory
                ? `> ${flow.balanceSheetSubcategory}`
                : ''}
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <FormLabel>Group</FormLabel>
            <Typography variant="body1">{group || '–'}</Typography>
          </Grid>
        </Grid>
      )}
    </Observer>
  );
};

FlowSummary.propTypes = {
  values: PropTypes.object.isRequired,
  groups: PropTypes.array.isRequired
};

const mapStateToProps = stores => ({
  groups: stores.groupStore.items
});

export default compose(inject(mapStateToProps))(FlowSummary);
