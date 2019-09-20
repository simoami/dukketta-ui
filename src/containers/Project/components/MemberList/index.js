import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'recompose';
import { inject, Observer } from 'mobx-react';
import { makeStyles } from '@material-ui/styles';
import Typography from '@material-ui/core/Typography';
import List from '@material-ui/core/List';
// import CloseIcon from '@material-ui/icons/Close';
import PersonIcon from '@material-ui/icons/Person';
import DrawerRow from 'components/Drawer/DrawerRow';

const useStyles = makeStyles(theme => ({
  avatarContainer: {
    minWidth: 32
  },
  avatar: {
    width: 24,
    height: 24,
    background: theme.standards.colors.gray[300],
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 3,
    marginRight: theme.spacing(1)
  },
  role: {
    marginLeft: theme.spacing(1)
  }
}));

const MemberList = ({ project, onDelete }) => {
  const classes = useStyles();

  return (
    <Observer>
      {() => (
        <List>
          {project &&
            project.members.map(m => (
              <DrawerRow
                key={m.membershipId}
                primary={m.fullName}
                icon={
                  <div className={classes.avatar}>
                    <PersonIcon />
                  </div>
                }
                // button={!m.isOwner}
                disableGutters
                action={
                  m.isOwner
                    ? {
                        component: (
                          <Typography
                            variant="overline"
                            className={classes.role}
                          >
                            {m.isOwner && 'Owner'}
                          </Typography>
                        )
                      }
                    : {
                        tooltip: 'Remove from project',
                        // className: 'show-on-hover',
                        // icon: CloseIcon,
                        onClick: onDelete
                      }
                }
                onClick={() => {}}
              />

              // <ListItem key={m.membershipId} disableGutters divider>
              //   <ListItemAvatar className={classes.avatarContainer}>
              //     <Avatar aria-label="Entity" className={classes.avatar}>
              //       <PersonIcon />
              //     </Avatar>
              //   </ListItemAvatar>
              //   <ListItemText
              //     primary={
              //       <>
              //         <Typography variant="subtitle1" display="inline">
              //           {m.fullName}
              //         </Typography>
              //         <Typography variant="overline" className={classes.role}>
              //           {m.role.name}
              //         </Typography>
              //       </>
              //     }
              //   />
              //   <ListItemSecondaryAction className={classes.optionsAction}>
              //     {/* <IconButton
              //   aria-label="Options"
              //   aria-owns={open ? 'menu-appbar' : null}
              //   aria-haspopup="true"
              //   onClick={e => this.onShowEntityMenu(item)(e)}
              // >
              //  <MoreVertIcon viewBox="-2 -2 28 28" />
              // </IconButton> */}
              //   </ListItemSecondaryAction>
              // </ListItem>
            ))}
        </List>
      )}
    </Observer>
  );
};

MemberList.propTypes = {
  project: PropTypes.object
};

const mapStateToProps = stores => ({
  project: stores.projectStore.item
});

export default compose(inject(mapStateToProps))(MemberList);
