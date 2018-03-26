import React, { Component }       from 'react';
import { createMuiTheme, MuiThemeProvider } from 'material-ui/styles';
import { fade, darken } from 'material-ui/styles/colorManipulator';
import { blueGrey, blue, pink } from 'material-ui/colors';

// Components
import Toolbar                    from 'material-ui/Toolbar';
import Logo                       from 'components/Logo';
import AppBar                     from './components/AppBar';
import TopRightBar                from './components/TopRightBar';
import PageNavigation             from './components/PageNavigation';


/* component styles */
import { styles } from './styles.scss';

const baseBGColor = '#2d3f52'; //blueGrey[800]; //'#21252B';
const baseTextColor = blueGrey[200]; //emphasize(baseBGColor, 0.75);

const darkTheme = theme => createMuiTheme({
  palette: {
    type: 'dark',
    // background: { paper: baseBGColor, default: baseBGColor },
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
        // background: baseBGColor,
        // color: baseTextColor,
        // height: 50
      }
    },
    MuiToolbar: {
      root: {
        background: baseBGColor,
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


class Header extends Component {
  constructor(props) {
    super(props);
  }

  render() {

    const { className, position, children,...rest } = this.props;

    return (
      <div className={[className, styles].join(' ')} {...rest}>
          <AppBar className="appbar" elevation={1} position={position} color="inherit">
            <MuiThemeProvider theme={darkTheme}>
              <Toolbar style={{ alignItems: 'stretch' }} disableGutters>
                <Logo style={{ width: 240 }} />
                <PageNavigation style={{ flex: 1 }} />
                <TopRightBar/>
              </Toolbar>
            </MuiThemeProvider>
            {children}
          </AppBar>
      </div>
    );
  }
}

export default Header;
