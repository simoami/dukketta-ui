import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';

// Components
import { injectIntl }    from 'react-intl';
import Typography                          from '@material-ui/core/Typography';

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2
  })
});


const mapStateToProps = stores => ({
  item: stores.flowStore.viewModel,
  flowStore: stores.flowStore,
  updating: stores.flowStore.updating,
  error: stores.flowStore.error
});

@inject(mapStateToProps)
@observer
class FlowForecasting extends React.Component {

  state = {
    viewType: 'monthly'
  };

  render() {

    const { viewType } = this.state;
    const { classes } = this.props;

    return (
      <div className={classes.root}>
        <Typography>{ viewType }</Typography>
        Forecasting View!
      </div>
    );
  }

      }
FlowForecasting.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string
};

export default withStyles(styles)(injectIntl(FlowForecasting));
