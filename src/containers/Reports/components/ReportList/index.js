import React, { Component }   from 'react';
import { inject, observer }   from 'mobx-react';
import { withStyles }           from '@material-ui/core/styles';

// Components
import Card from '@material-ui/core/Card';
import ListItem from '@material-ui/core/ListItem';
import {Link} from 'react-router-dom';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import Avatar from '@material-ui/core/Avatar';
import ListItemText from '@material-ui/core/ListItemText';
import Typography from '@material-ui/core/Typography';
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction';
import green from '@material-ui/core/colors/green';
import ShowChartIcon       from '@material-ui/icons/ShowChart';
import NavigateNextIcon       from '@material-ui/icons/NavigateNext';

const styles = theme => ({
  card: {
    marginBottom: '1rem'
  },
  cardContent: {
    padding: 0,
    '&:last-child': {
      paddingBottom: theme.spacing.unit
    }
  },
  avatar: {
    backgroundColor: green[400],
    width: 40,
    height: 40
  },
  icon: {
    width: '90%',
    height: '90%'
  },
  listItem: {
    padding: '0 24px 4px 8px'
  },
  optionsAction: {
    right: '1em'
  },
  headerText: {
    marginBottom: theme.spacing.unit * 2
  }
});

@inject('projectStore') @observer
class ReportList extends Component {

  render() {

    const {
      classes,
      projects
    } = this.props;

    return (
      <div style={{flex: 1}}>
        <Typography variant="body1" className={classes.headerText}>Select a Project</Typography>
        { projects.map((project) => (
          <Card className={classes.card} key={project.id}>
            <ListItem
              dense
              button
              component={Link}
              to={`/projects/${project.id}`}
            >
              <ListItemIcon className="icon">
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
                    <Typography variant="title">{project.name}</Typography>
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
      </div>
    );
  }
}

export default withStyles(styles)(ReportList);
