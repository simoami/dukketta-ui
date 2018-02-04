import React, { Component }       from 'react';
import { connect }                from 'react-redux';
import AppBar                     from 'components/AppBar';
import Logo                       from 'components/Logo';
import TopRightBar                from 'components/TopRightBar';
import PageNavigation             from 'components/PageNavigation';
import Toolbar                    from 'material-ui/Toolbar';
import { createMuiTheme, MuiThemeProvider } from 'material-ui/styles';
import { fade, darken } from 'material-ui/styles/colorManipulator';

import { blueGrey, blue, pink } from 'material-ui/colors';

/* component styles */
import { styles } from './styles.scss';

const baseBGColor = '#2d3f52'; //blueGrey[800]; //'#21252B';
const baseTextColor = blueGrey[200]; //emphasize(baseBGColor, 0.75);

const darkTheme = theme => createMuiTheme({
  palette: {
    type: 'dark',
    background: { paper: baseBGColor, default: baseBGColor },
    primary: { main: blue[500] },
    secondary: { main: pink[500] },
    action: {
      disabled: fade(baseTextColor, 0.3),
      hover: darken(baseBGColor, 0.3)
    },
    text: {
      primary: baseTextColor
    }
  },
  overrides: {
    MuiAppBar: {
      root: {
        background: baseBGColor,
        color: baseTextColor,
        height: 50
      }
    },
    MuiToolbar: {
      root: {
        height: 50,
        minHeight: 50,
        [theme.breakpoints.up('sm')]: {
          minHeight: 50
        }
      }
    },
    MuiMenuItem: {
      root: { paddingTop: 8, paddingBottom: 8, fontWeight: 300 }
    },
    MuiButton: {
      root: { fontWeight: 400 }
    }
  }
});

class Header extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div className={styles}>
        <MuiThemeProvider theme={darkTheme}>
          <AppBar position="static" color="inherit">
            <Toolbar style={{ alignItems: 'stretch' }}>
              <Logo style={{ width: 140 }} />
              <PageNavigation style={{ flex: 1 }} />
              <TopRightBar/>
            </Toolbar>
          </AppBar>
        </MuiThemeProvider>
      </div>
    );
  }
}

function mapStateToProps(state) {
  return {
    user: state.user
  };
}

export default connect(mapStateToProps)(Header);
