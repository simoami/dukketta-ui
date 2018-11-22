import React, { Component }     from 'react';
import PropTypes                from 'prop-types';
import { withStyles }           from '@material-ui/core/styles';
import { inject, observer }   from 'mobx-react';
import { Link }                 from 'react-router-dom';

import Card                     from '@material-ui/core/Card';
import ListItem                 from '@material-ui/core/ListItem';
import ListItemAvatar             from '@material-ui/core/ListItemAvatar';
import ListItemSecondaryAction  from '@material-ui/core/ListItemSecondaryAction';
import ListItemText             from '@material-ui/core/ListItemText';
import MoreVertIcon             from '@material-ui/icons/MoreVert';
import EntityIcon               from './icon-entity.png';
import Typography               from '@material-ui/core/Typography';
import IconButton               from '@material-ui/core/IconButton';
import Avatar                   from '@material-ui/core/Avatar';
import green                    from '@material-ui/core/colors/green';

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
    backgroundColor: green[500]
  },
  icon: {
    width: 40,
    height: 40
  },
  listItem: {
    padding: '0 24px 0 8px'
  },
  optionsAction: {
    right: '1em'
  }
});

@inject('viewStore', 'projectStore', 'entityStore') @observer
class EntityList extends Component {

  onShowEntityMenu = entity => event => {

    this.props.viewStore.setSelected(entity);
    this.props.viewStore.toggleEntityContextMenu(event.currentTarget)
  };

  render() {

    const {
      classes,
      project
    } = this.props;

    return (
      <div style={{flex: 1}}>
        { project && (project.entities || []).map((item) => (
          <Card className={classes.card} key={item.id}>
            <ListItem
              dense
              button
              component={Link}
              to={`/projects/${project.id}/entity/${item.id}`}
            >
              <ListItemAvatar className="icon">
                <Avatar aria-label="Entity" className={classes.avatar}>
                  <img src={EntityIcon} className={classes.icon}/>
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                className={classes.listItem}
                disableTypography
                primary={<Typography variant="h6">{item.name}</Typography>}
                secondary={<Typography variant="caption">{item.description || null}</Typography>}
              />
              <ListItemSecondaryAction className={classes.optionsAction}>
                <IconButton
                  aria-label="Options"
                  aria-owns={open ? 'menu-appbar' : null}
                  aria-haspopup="true"
                  onClick={(e) => this.onShowEntityMenu(item)(e)}
                ><MoreVertIcon viewBox="-2 -2 28 28"/></IconButton>

              </ListItemSecondaryAction>
            </ListItem>
          </Card>
        )) }
      </div>
    );
  }
}

EntityList.propTypes = {
  project: PropTypes.object
};

export default withStyles(styles)(EntityList);
