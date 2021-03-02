import { blueGrey } from '@material-ui/core/colors'
import { createMuiTheme, fade, darken } from '@material-ui/core'

const baseBGColor = '#263d48'
const baseTextColor = blueGrey[200] // emphasize(baseBGColor, 0.75);
const defaultFontFamily = '"Rubik", "Helvetica", "Arial", sans-serif'

export const darkTheme = theme =>
  createMuiTheme({
    palette: {
      type: 'dark',
      background: { paper: baseBGColor, default: baseBGColor },
      primary: {
        main: baseBGColor, // blue[500]
      },
      secondary: theme.palette.secondary,
      action: {
        disabled: fade(baseTextColor, 0.3),
        hover: darken(theme.standards.colors.gray[1000], 0.3),
      },
      text: {
        primary: baseTextColor,
        secondary: fade(baseTextColor, 0.6),
      },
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
