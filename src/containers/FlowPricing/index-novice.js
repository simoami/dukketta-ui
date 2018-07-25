/*
import React                  from 'react';
import PropTypes              from 'prop-types';
import { inject, observer }   from 'mobx-react';
import { withStyles }         from '@material-ui/core/styles';

// Components
import { FormattedMessage, FormattedNumber, injectIntl } from 'react-intl';
import Button                              from '@material-ui/core/Button';
import Grid                                from '@material-ui/core/Grid';
import Typography                          from '@material-ui/core/Typography';

const styles = theme => ({
  root: theme.mixins.gutters({
    paddingTop: theme.spacing.unit * 2,
    paddingBottom: theme.spacing.unit * 2
  }),
  scrollContainer: {
    overflow: 'auto'
  },
  sectionWrapper: {
    display: 'inline-block',
    position: 'relative',
    paddingTop: theme.spacing.unit * 5,
    marginBottom: theme.spacing.unit * 2,
    '& [data-sticky-horizontal]': {
      position: 'absolute',
      top: 0
    }
  },
  tableWrapper: {
    marginTop: theme.spacing.unit ,
    borderBottom: `1px solid ${theme.palette.divider}`,
    display: 'inline-flex'
  },
  cellWrapper: {
    width: 70,
    minWidth: 70,
    '&:hover': {
      backgroundColor: theme.standards.colors.gray[200]
    }
  },
  cellHeader: {
    ...theme.typography.caption,
    cursor: 'default',
    display: 'flex',
    justifyContent: 'center',
    backgroundColor: theme.standards.colors.gray[200],
    lineHeight: '1.6rem',
    fontSize: '75%'
  },
  cellValue: {
    cursor: 'default',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40
  },
  actionBar: {
    marginTop: theme.spacing.unit
  }
});


const mapStateToProps = stores => ({
  item: stores.flowStore.viewModel,
  flowStore: stores.flowStore,
  updating: stores.flowStore.updating,
  error: stores.flowStore.error
});

@inject(mapStateToProps)
@observer
class FlowPricing extends React.Component {

  state = {
    viewType: 'monthly'
  };

  hStickies = [];
  vStickies = [];

  getCell = ({ header, value }) => {

    const { classes } = this.props;
    return (
      <div key={header} className={ classes.cellWrapper}>
        <div className={ classes.cellHeader}>{header}</div>
        <div className={ classes.cellValue}>{ value ? <FormattedNumber format="decimal" value={value} /> : '-' }</div>
      </div>
    );
  };

  componentDidMount() {
    this.hStickies = document.querySelectorAll('[data-sticky-horizontal]');
    this.vStickies = document.querySelectorAll('[data-sticky-vertical]');
  }

  onScroll = (e) => {
    if (this.hStickies) {
      this.hStickies.forEach((el) => el.style.left = `${e.target.scrollLeft}px`);
    }
    if (this.vStickies) {
      this.vStickies.forEach((el) => el.style.top = `${e.target.scrollLeft}px`);
    }
  };

  render() {

    const {
      viewType
    } = this.state;

    const {classes, item, updating, intl} = this.props;

    const year = Array.apply(null, Array(12)).map(Number.prototype.valueOf,0);
    const cashValues = [0,120,0,0,0,0,0,0,0,0,0,0].concat(year);
    const recognitionValues = [0,0,120,0,0,0,0,0,0,0,0,0].concat(year);
    const invoiceValues = [120,0,0,0,0,0,0,0,0,0,0,0].concat(year);

    return (
      <div className={classes.root}>
        <Grid container spacing={24}>

          <Grid item xs={12} onScroll={this.onScroll} className={classes.scrollContainer}>

              <section className={classes.sectionWrapper}>
                <div data-sticky-horizontal>
                  <Typography variant="subheading">Cash</Typography>
                  <Typography variant="caption">Identifies how the work gets paid according to the timeline below</Typography>
                </div>
                <div className={classes.tableWrapper}>
                  { cashValues.map((value, i) => this.getCell({ header: `M${i+1}`, value }) )}
                </div>
              </section>

              <section className={classes.sectionWrapper}>
                <div data-sticky-horizontal>
                  <Typography variant="subheading">Recognition</Typography>
                  <Typography variant="caption">Some description</Typography>
                </div>
                <div className={classes.tableWrapper}>
                  { recognitionValues.map((value, i) => this.getCell({ header: `M${i+1}`, value }) )}
                </div>
              </section>

              <section className={classes.sectionWrapper}>
                <div data-sticky-horizontal>
                  <Typography variant="subheading">Invoice</Typography>
                  <Typography variant="caption">some description</Typography>
                </div>
                <div className={classes.tableWrapper}>
                  { invoiceValues.map((value, i) => this.getCell({ header: `M${i+1}`, value }) )}
                </div>
              </section>

          </Grid>

          <Grid item xs={12} className={classes.actionBar}>
            <Button color="primary" onClick={this.onReset} className={classes.button} disabled={!item.isDirty}>
              <FormattedMessage id="common.actions.reset" />
            </Button>
            <Button variant="contained" color="primary" onClick={this.onSave} className={classes.button} disabled={!item.isDirty}>
              {!updating ? <FormattedMessage id="common.actions.save" /> : <CircularProgress size={24} className={classes.buttonProgress} />}
            </Button>
            {/!*<Button color="primary" onClick={this.onSave} className={classes.button} disabled={!item.isDirty}>*!/}
            {/!*{!updating ? (<FormattedMessage id="common.actions.saveContinue" defaultMessage="Save & Continue" />) : <CircularProgress size={24} className={classes.buttonProgress} />}*!/}
            {/!*</Button>*!/}
          </Grid>

        </Grid>

      </div>
    );
  }
}

FlowPricing.propTypes = {
  classes: PropTypes.object.isRequired,
  flowId: PropTypes.string
};

export default withStyles(styles)(injectIntl(FlowPricing));
*/
