import React, {Component} from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import { inject, observer } from 'mobx-react';
import Toolbar                  from '@material-ui/core/Toolbar';
import ReportIcon               from '@material-ui/icons/Equalizer';
import TrendingUpIcon           from '@material-ui/icons/TrendingUp';
import Content                  from 'components/Content';
import Breadcrumb, { BreadcrumbItem } from 'components/Breadcrumb';
import NavigateNextIcon         from '@material-ui/icons/NavigateNext';
import BusinessIcon             from '@material-ui/icons/Business';
import Typography               from '@material-ui/core/Typography';
import Grid                     from '@material-ui/core/Grid';
import Card                     from '@material-ui/core/Card';
import CardContent              from '@material-ui/core/CardContent';
import Button                   from '@material-ui/core/Button';
import { Link }                 from 'react-router-dom';
import Avatar                   from '@material-ui/core/Avatar';
import ShowChartIcon            from '@material-ui/icons/ShowChart';
import ListItemIcon             from '@material-ui/core/ListItemIcon';
import ListItem                 from '@material-ui/core/ListItem';
import ListItemText             from '@material-ui/core/ListItemText';
import green                    from '@material-ui/core/colors/green';
import Counter                  from 'components/Counter';
import Currency                 from 'components/Currency';
import { fade }                 from '@material-ui/core/styles/colorManipulator';

const styles = theme => ({
  content: theme.mixins.gutters({
    paddingTop: 25,
    paddingBottom: 25
  }),
  toolbar: {
    background: 'white',
    boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
    minHeight: theme.mixins.toolbar.minHeight,
    paddingLeft: theme.spacing.unit * 2,
    paddingRight: theme.spacing.unit * 2
  },
  cardContent: {
    paddingBottom: theme.spacing.unit,
    minHeight: 90
  },
  cardActions: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: 0
  },
  headerText: {
    marginBottom: theme.spacing.unit * 2
  },
  avatar: {
    backgroundColor: green[400],
    width: 40,
    height: 40
  },
  listItem: {
    padding: '0 0 4px 4px'
  },
  summaryHeader: {
    marginBottom: theme.spacing.unit * 2
  },
  metricsBlock: {
    display: 'flex',
    justifyContent: 'flex-end'
  },
  metricWidget: {
    display: 'flex',
    alignItems: 'center',
    marginLeft: theme.spacing.unit * 2,
    minWidth: 135,
    padding: '10px 16px',
    borderRadius: 4,
    boxShadow: '0 0px 2px rgba(0,0,0,0.1)',
    backgroundColor: theme.palette.common.white,
    '&:first-child': {
      marginLeft: 0
    },
    [theme.breakpoints.down('xs')]: {
      width: '50%'
    }
  },
  metricWidgetLabel: {
    textTransform: 'uppercase',
    fontSize: theme.typography.pxToRem(10),
    fontWeight: 500
  },
  metricWidgetValue: {
    lineHeight: 1.5
  },
  widgetIcon: {
    color: fade(theme.palette.text.secondary, 0.2),
    marginLeft: -theme.spacing.unit,
    marginRight: theme.spacing.unit,
    width: 32,
    height: 32
  }
});

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  getProjectById: stores.projectStore.getById,
  project: stores.projectStore.item
});

@inject(mapStateToProps) @observer
class ReportOverview extends Component {

  componentDidMount() {

    const id = this.props.match.params.projectId;
    this.loadData(id);
  }

  componentDidUpdate(prevProps) {

    const id = this.props.match.params.projectId;
    if (id !== prevProps.match.params.projectId) {
      this.loadData(id);
    }
  }

  loadData = (id) => {
    this.props.getProjectById(id);
  };

  render() {

    const { classes, match, project } = this.props;

    const currency = 'usd';

    return (
      <Content topToolbar={(
        <Toolbar className={classes.toolbar}>
          <Breadcrumb style={{ flex: 1 }} separator={NavigateNextIcon}>
            <BreadcrumbItem icon={<ReportIcon/>} label="Reports" component={Link} to="/reports"/>
            <BreadcrumbItem icon={<BusinessIcon/>} label={project ? project.name : ''} active />
          </Breadcrumb>
        </Toolbar>
      )}>
        <div className={classes.content}>

          <Grid container spacing={24} className={classes.summaryHeader}>
            <Grid item xs={12} sm={5}>
              <ListItem dense disableGutters>
                <ListItemIcon>
                  <Avatar aria-label="Entity" className={classes.avatar}>
                    <ShowChartIcon/>
                  </Avatar>
                </ListItemIcon>
                <ListItemText
                  className={classes.listItem}
                  disableTypography
                  primary={
                    <div>
                      <Typography variant="caption">Project</Typography>
                      <Typography variant="title">{project && project.name}</Typography>
                    </div>
                  }
                />
              </ListItem>
            </Grid>
            <Grid item xs={12} sm={7} className={classes.metricsBlock}>
              <div className={classes.metricWidget}>
                <TrendingUpIcon className={classes.widgetIcon} />
                <div>
                  <Typography variant="caption" className={classes.metricWidgetLabel}>Projected Value</Typography>
                  <Typography variant="display2" className={classes.metricWidgetValue}>
                    <Counter end={4900216} duration={1.5}>
                      {({ value }) => (
                        <Currency currency={currency} noDecimals={true} value={value} />
                      )}
                    </Counter>
                  </Typography>
                </div>
              </div>
              <div className={classes.metricWidget}>
                <TrendingUpIcon className={classes.widgetIcon} />
                <div>
                  <Typography variant="caption" className={classes.metricWidgetLabel}>Net Income</Typography>
                  <Typography variant="display2" className={classes.metricWidgetValue}>
                    <Counter end={1234000} duration={1.5}>
                      {({ value }) => (
                        <Currency currency={currency} noDecimals={true} value={value} />
                      )}
                    </Counter>
                  </Typography>
                </div>
              </div>
            </Grid>
          </Grid>

          <Card>
            <CardContent>
              <Typography variant="title" className={classes.headerText}>Available Reports</Typography>

              <Grid container spacing={24}>
                <Grid item xs={12} sm={6} md={4}>
                  <div className={classes.cardContent}>
                    <Typography variant="display1" component="h2">Profit & Loss</Typography>
                    <Typography component="p">Shows money you earned (income) and money you spent (expenses) so you can see how profitable you are. Also called an income statement.</Typography>
                  </div>
                  <div className={classes.cardActions}>
                    <Button component={Link} to={`${match.url}/report/pl`} color="secondary">Run</Button>
                  </div>
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <div className={classes.cardContent}>
                    <Typography variant="display1" component="h2">Cash Flow</Typography>
                    <Typography component="p">Measures the net amount of cash that the entity receives and disburses.</Typography>
                  </div>
                  <div className={classes.cardActions}>
                    <Button component={Link} to={`${match.url}/report/cf`} color="secondary">Run</Button>
                  </div>
                </Grid>

                <Grid item xs={12} sm={6} md={4}>
                  <div className={classes.cardContent}>
                    <Typography variant="display1" component="h2">Balance Sheet</Typography>
                    <Typography component="p">Lists what you own (assets), what your debts are (liabilities), and what you've invested in (equity).</Typography>
                  </div>
                  <div className={classes.cardActions}>
                    <Button component={Link} to={`${match.url}/report/bs`} color="secondary">Run</Button>
                  </div>
                </Grid>

              </Grid>
            </CardContent>
          </Card>

        </div>
      </Content>);
  }
}

ReportOverview.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles)(ReportOverview);
