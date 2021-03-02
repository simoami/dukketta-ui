import { blueGrey } from '@material-ui/core/colors'
import { createMuiTheme, fade, lighten } from '@material-ui/core'

const baseBGColor = '#FFFFFF'
const baseTextColor = '#293331'
const defaultFontFamily = '"Rubik", "Helvetica", "Arial", sans-serif'

export const theme = theme =>
  createMuiTheme({
    palette: {
      type: 'light',
      background: { paper: baseBGColor, default: baseBGColor },
      primary: {
        main: '#263d48',
      },
      secondary: {
        main: '#17886f',
      },
      action: {
        selected: blueGrey[300],
        disabled: fade(baseTextColor, 0.3),
        hover: fade('#263d48', 0.08),
      },
      text: {
        primary: baseTextColor,
        secondary: lighten(baseTextColor, 0.6),
      },

      // divider: fade(gray[800], 0.1),
      // background: {
      //   default: gray[50],
      // },
      // action: {
      //   selected: natural.blue,
      //   hover: fade(natural.gray, 0.08),
      // },
    },
    typography: {
      fontFamily: defaultFontFamily,
      useNextVariants: true,
    },
    overrides: {
      MuiAppBar: {
        root: {
          // background: baseBGColor,
          // color: baseTextColor,
          // height: 50
        },
      },
      MuiToolbar: {
        root: {
          background: baseBGColor, // theme.standards.colors.gray[1000],
          color: baseTextColor,
        },
      },
      MuiPaper: {
        root: {
          backgroundColor: baseBGColor, // theme.standards.colors.gray[1000],
        },
      },
      MuiTooltip: {
        tooltip: {
          backgroundColor: baseBGColor,
          // backgroundColor: gray[800],
          color: theme.palette.common.white,
          boxShadow: theme.shadows[1],
          fontWeight: theme.typography.fontWeightRegular,
          fontSize: theme.typography.pxToRem(14),
          padding: theme.spacing(1, 1.5),
        },
        popper: {
          pointerEvents: 'none',
        },
      },
      MuiMenuItem: {
        root: {
          paddingTop: 8,
          paddingBottom: 8,
          fontSize: 'inherit',
          // fontWeight: 300
        },
      },
      MuiButton: {
        root: { fontWeight: 400 },
      },
      MuiListItemText: {
        inset: {
          paddingLeft: 36,
        },
      },
      MuiListItemIcon: {
        root: {
          minWidth: 36,
        },
      },
    },
    standards: {
      drawerWidth: 220,
      drawerCollapsedWidth: 56,
      sidebarWidth: 220,
      sidebarShrunkWidth: 20,
      containerWidth: 1440,
    },

  })
