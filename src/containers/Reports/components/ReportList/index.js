import React, { Component }     from 'react';
import { inject, observer }     from 'mobx-react';
import { withStyles }           from '@material-ui/core/styles';
import { Link, Redirect }       from 'react-router-dom';

// Components
import Card                     from '@material-ui/core/Card';
import ListItem                 from '@material-ui/core/ListItem';
import ListItemAvatar           from '@material-ui/core/ListItemAvatar';
import Avatar                   from '@material-ui/core/Avatar';
import ListItemText             from '@material-ui/core/ListItemText';
import Typography               from '@material-ui/core/Typography';
import ListItemSecondaryAction  from '@material-ui/core/ListItemSecondaryAction';
import green                    from '@material-ui/core/colors/green';
import ShowChartIcon            from '@material-ui/icons/ShowChart';
import NavigateNextIcon         from '@material-ui/icons/NavigateNext';
import CircularProgress         from '@material-ui/core/CircularProgress';
import Toolbar                  from '@material-ui/core/Toolbar';
import ReportIcon               from '@material-ui/icons/Equalizer';
import EmptyState               from 'components/EmptyState';
import ReportImage              from 'components/SvgIcons/Report';
import Content                  from 'components/Content';
import Breadcrumb, { BreadcrumbItem } from 'components/Breadcrumb';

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
  card: {
    marginBottom: '1rem'
  },
  avatar: {
    backgroundColor: green[400],
    width: 40,
    height: 40
  },
  listItem: {
    padding: '0 24px 4px 8px'
  },
  optionsAction: {
    right: '1em'
  },
  headerText: {
    marginBottom: theme.spacing.unit * 2
  },
  loadingIcon: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -12,
    marginLeft: -12
  }
});

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  getAllProjects: stores.projectStore.getAll,
  projects: stores.projectStore.items,
  loading: stores.projectStore.loading
});

@inject(mapStateToProps) @observer
class ReportList extends Component {

  componentDidMount() {

    this.loadData();
    this.props.viewStore.hideLoadingMask();
  }

  loadData = () => {

    this.props.getAllProjects();
  };

  render() {

    const {
      classes,
      projects,
      loading
    } = this.props;

    const [firstProject] = projects;

    const emptyStateProps = {
      header: 'No reports to display yet',
      description: 'Before we can display any reports, ' +
        'you will need to create a new project and build your financial model.',
      image: <ReportImage />,
      imageWidth: 80,
      imageHeight: 80
    };

    if (projects.length === 1) {
      return <Redirect to={`/reports/project/${firstProject.id}`} />
    }

    return (
      <div style={{flex: 1}}>
        <Content topToolbar={(
          <Toolbar className={classes.toolbar}>
            <Breadcrumb style={{ flex: 1 }} separator={NavigateNextIcon}>
              <BreadcrumbItem icon={<ReportIcon/>} label="Reports" active />
            </Breadcrumb>
          </Toolbar>
        )}>
          <div className={classes.content}>

            <Typography variant="subtitle1" className={classes.headerText}>Select a Project</Typography>
            { projects.map((project) => (
              <Card className={classes.card} key={project.id}>
                <ListItem
                  button
                  component={Link}
                  to={`/reports/project/${project.id}`}
                >
                  <ListItemAvatar>
                    <Avatar aria-label="Entity" className={classes.avatar}>
                      <ShowChartIcon/>
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    className={classes.listItem}
                    disableTypography
                    primary={
                      <div>
                        <Typography variant="caption">Project</Typography>
                        <Typography variant="h6">{project.name}</Typography>
                      </div>
                    }
                    secondary={<Typography variant="caption">{project.description || null}</Typography>}
                  />
                  <ListItemSecondaryAction className={classes.optionsAction}>
                    <NavigateNextIcon />
                  </ListItemSecondaryAction>
                </ListItem>
              </Card>
            )) }
            {!projects.length && !loading &&
            <EmptyState {...emptyStateProps} />
            }
            { loading && <CircularProgress color="inherit" className={classes.loadingIcon} /> }
          </div>
        </Content>
      </div>
    );
  }
}

export default withStyles(styles)(ReportList);
