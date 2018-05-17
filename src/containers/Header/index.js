import React                      from 'react';
import { createMuiTheme, MuiThemeProvider } from '@material-ui/core/styles';
import { fade, darken }           from '@material-ui/core/styles/colorManipulator';
import blueGrey                   from '@material-ui/core/colors/blueGrey';
import blue                       from '@material-ui/core/colors/blue';
import pink                       from '@material-ui/core/colors/pink';

// Components
import Toolbar                    from '@material-ui/core/Toolbar';
import AppBar                     from '@material-ui/core/AppBar';
import Logo                       from 'components/Logo';
import TopRightBar                from './components/TopRightBar';
import PageNavigation             from './components/PageNavigation';

const baseTextColor = blueGrey[200]; //emphasize(baseBGColor, 0.75);

const darkTheme = theme => createMuiTheme({
  palette: {
    type: 'dark',
    // background: { paper: baseBGColor, default: baseBGColor },
    primary: { main: blue[500] },
    secondary: { main: pink[500] },
    action: {
      disabled: fade(baseTextColor, 0.3),
      hover: darken(theme.standards.colors.gray[1000], 0.3)
    },
    text: {
      primary: baseTextColor
    }
  },
  overrides: {
    MuiAppBar: {
      root: {
        // background: baseBGColor,
        // color: baseTextColor,
        // height: 50
      }
    },
    MuiToolbar: {
      root: {
        background: theme.standards.colors.gray[1000],
        color: baseTextColor,
        height: theme.mixins.toolbar.minHeight,
        minHeight: theme.mixins.toolbar.minHeight,
        [theme.breakpoints.up('sm')]: {
          minHeight: theme.mixins.toolbar.minHeight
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


export default function Header({ className, position, children,...rest }) {

  return (
    <AppBar classes={{ root: className }} elevation={1} position={position} color="inherit" {...rest}>
      <MuiThemeProvider theme={darkTheme}>
        <Toolbar style={{ alignItems: 'stretch' }} disableGutters>
          <Logo style={{ width: 240 }} />
          <PageNavigation style={{ flex: 1 }} />
          <TopRightBar/>
        </Toolbar>
      </MuiThemeProvider>
      {children}
    </AppBar>
  );
}
