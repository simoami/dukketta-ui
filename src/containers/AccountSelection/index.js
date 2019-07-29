import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { inject, Observer } from 'mobx-react';
import { makeStyles } from '@material-ui/styles';
import { FormattedMessage } from 'react-intl';

// Components
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import ListItemAvatar from '@material-ui/core/ListItemAvatar';
import Avatar from '@material-ui/core/Avatar';
import Paper from '@material-ui/core/Paper';
import Typography from '@material-ui/core/Typography';
import BusinessIcon from '@material-ui/icons/Business';
import Logo from 'components/Logo';

const useStyles = makeStyles(() => ({
  frame: {
    marginTop: '5rem',
    maxWidth: 396,
    width: '100%',
    margin: '0 auto'
  },
  header: {
    backgroundColor: '#2d3f52',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '4rem'
  },
  title: {
    padding: '0 2rem 1rem'
  },
  content: {
    padding: '2rem 0 1rem'
  },
  list: {
    position: 'relative',
    overflow: 'auto',
    maxHeight: 300
  }
}));

const AccountSelection = ({ viewStore, profile }) => {
  const classes = useStyles();
  const accounts = profile ? profile.memberships.map(m => m.account) : [];
  console.log('accounts', profile, accounts);
  useEffect(() => {
    viewStore.hideLoadingMask();
  }, []);

  return (
    <Observer>
      {() => (
        <Paper className={classes.frame} elevation={10}>
          <header className={classes.header}>
            <Logo />
          </header>
          <div className={classes.content}>
            <Typography variant="h6" className={classes.title}>
              <FormattedMessage id="accountSelection.title" />
            </Typography>
            <List className={classes.list}>
              {accounts.map((account, idx) => (
                <a
                  href={account.baseUrl}
                  key={`account-${account.subdomain}-${idx}`}
                >
                  <ListItem button>
                    <ListItemAvatar>
                      <Avatar>
                        <BusinessIcon />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      classes={{
                        primary: classes.typography
                      }}
                      primary={
                        <Typography variant="subtitle1">
                          {account.name}
                        </Typography>
                      }
                    />
                  </ListItem>
                </a>
              ))}
            </List>
          </div>
        </Paper>
      )}
    </Observer>
  );
};

AccountSelection.propTypes = {
  viewStore: PropTypes.object.isRequired,
  authStore: PropTypes.object.isRequired,
  profile: PropTypes.object
};

const mapStateToProps = stores => ({
  viewStore: stores.viewStore,
  authStore: stores.authStore,
  accountStore: stores.accountStore,
  profile: stores.userStore.profile
});

export default inject(mapStateToProps)(AccountSelection);
