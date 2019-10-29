import { createMuiTheme } from '@material-ui/core/styles'
import {
  fade,
  darken,
  lighten,
  emphasize,
} from '@material-ui/core/styles/colorManipulator'
import { gray, natural } from './colors'

const shadowKeyUmbraOpacity = 0.2 - 0.1
const shadowKeyPenumbraOpacity = 0.14 - 0.1
const shadowAmbientShadowOpacity = 0.12 - 0.1
const tonalOffset = 0.1
const contrastThreshold = 2.5
const htmlFontSize = 14
const fontSize = 12
const fontWeightLight = 300
const fontWeightRegular = 400
const fontWeightMedium = 500

const coef = fontSize / 14
const pxToRem = size => `${(size / htmlFontSize) * coef}rem`
const altFontFamily =
  '-apple-system,system-ui,BlinkMacSystemFont,' +
  'Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif'
const numberFontFamily = 'Lato,sans-serif'

let theme = createMuiTheme({
  palette: {
    primary: {
      main: gray[1000],
    },
    secondary: {
      main: natural.green,
    },
    info: {
      light: lighten(natural.lightBlue, tonalOffset),
      main: natural.lightBlue,
      dark: darken(natural.lightBlue, tonalOffset * 1.5),
    },
    success: {
      light: lighten(natural.green, tonalOffset),
      main: natural.green,
      dark: darken(natural.green, tonalOffset * 1.5),
    },
    warning: {
      light: lighten(natural.yellow, tonalOffset),
      main: natural.yellow,
      dark: darken(natural.yellow, tonalOffset * 1.5),
    },
    error: {
      light: lighten(natural.red, tonalOffset),
      main: natural.red,
      dark: darken(natural.red, tonalOffset * 1.5),
    },
    divider: fade(gray[800], 0.1),
    background: {
      default: gray[50],
    },
    action: {
      selected: natural.blue,
      hover: fade(natural.gray, 0.08),
    },
    text: {
      primary: natural.black,
      secondary: gray[600],
    },
    tonalOffset,
    contrastThreshold,
  },
  typography: {
    // Tell Material-UI what the font-size on the html element is.
    htmlFontSize,
    fontSize,
    useNextVariants: true,
    number: {
      fontFamily: numberFontFamily,
      // fontWeight: fontWeightLight
    },
    h1: {
      fontFamily: altFontFamily,
      fontSize: pxToRem(96),
      fontWeight: fontWeightLight,
    },
    h2: {
      fontFamily: altFontFamily,
      fontSize: pxToRem(60),
      fontWeight: fontWeightLight,
    },
    h3: {
      fontFamily: altFontFamily,
      fontSize: pxToRem(48),
      fontWeight: fontWeightRegular,
    },
    h4: {
      fontFamily: altFontFamily,
      fontSize: pxToRem(34),
      fontWeight: fontWeightRegular,
    },
    h5: {
      fontFamily: altFontFamily,
      fontSize: pxToRem(24),
      fontWeight: fontWeightRegular,
    },
    h6: {
      fontFamily: altFontFamily,
      fontSize: pxToRem(20),
      fontWeight: fontWeightRegular,
    },
    subtitle1: {
      fontFamily: altFontFamily,
      fontSize: pxToRem(16),
      fontWeight: fontWeightRegular,
    },
    subtitle2: {
      // fontSize: pxToRem(14),
      // fontWeight: fontWeightMedium
    },
    body1: {
      // fontSize: pxToRem(16),
      fontWeight: fontWeightLight,
    },
    body2: {
      // fontSize: pxToRem(14),
      // fontWeight: fontWeightRegular
    },
    button: {
      fontSize: pxToRem(14),
      fontWeight: fontWeightMedium,
    },
    caption: {
      color: gray[600],
      // fontSize: pxToRem(12),
      // fontWeight: fontWeightRegular
    },
    overline: {
      fontSize: pxToRem(10),
      // fontWeight: fontWeightRegular
    },

    // display4: {
    //   fontWeight: fontWeightRegular,
    //   fontSize: '1.6rem',
    //   color: 'inherit',
    //   lineHeight: 2
    // },
    // display3: {
    //   fontWeight: fontWeightRegular,
    //   fontSize: '1.4rem',
    //   color: 'inherit',
    //   lineHeight: 2
    // },
    // display2: {
    //   fontWeight: fontWeightRegular,
    //   fontSize: '1.2rem',
    //   color: 'inherit',
    //   lineHeight: 2
    // },
    // display1: {
    //   fontWeight: fontWeightRegular,
    //   fontSize: '1rem',
    //   color: 'inherit',
    //   lineHeight: 2
    // },
    // headline: {},
    // title: {
    //   fontWeight: fontWeightLight,
    //   fontSize: '1.2rem'
    // },
    // subheading: {
    //   fontWeight: fontWeightLight,
    //   fontSize: '0.9rem'
    // },
    // body2: {
    //   fontWeight: fontWeightRegular
    // },
    // body1: {
    //   fontWeight: fontWeightLight
    // },

    // caption: {},
    // button: {}
  },
  mixins: {
    toolbar: {
      minHeight: 48,
    },
  },
  shadows: [
    'none',
    createShadow(0, 1, 3, 0, 0, 1, 1, 0, 0, 2, 1, -1),
    createShadow(0, 1, 5, 0, 0, 2, 2, 0, 0, 3, 1, -2),
    createShadow(0, 1, 8, 0, 0, 3, 4, 0, 0, 3, 3, -2),
    createShadow(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0),
    createShadow(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0),
    createShadow(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0),
    createShadow(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1),
    createShadow(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2),
    createShadow(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2),
    createShadow(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3),
    createShadow(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3),
    createShadow(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4),
    createShadow(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4),
    createShadow(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4),
    createShadow(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5),
    createShadow(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5),
    createShadow(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5),
    createShadow(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6),
    createShadow(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6),
    createShadow(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7),
    createShadow(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7),
    createShadow(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7),
    createShadow(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8),
    createShadow(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8),
  ],
  standards: {
    drawerWidth: 240,
    colors: {
      gray,
      natural,
    },
  },
})

const light = theme.palette.type === 'light'

const gutters = theme.mixins.gutters({
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(2),
  [theme.breakpoints.up('sm')]: {
    paddingLeft: theme.spacing(3),
    paddingRight: theme.spacing(3),
  },
})

const bottomLineColor = light ? fade(gray[600], 0.25) : fade('white', 0.25)

theme = {
  ...theme,
  overrides: {
    MuiCardHeader: {
      root: {
        padding: '1rem',
      },
      avatar: {
        marginRight: '0.8rem',
      },
      title: {
        // fontWeight: theme.typography.fontWeightLight,
        // fontSize: '1.2rem',
        // lineHeight: '1.4em'
      },
      subheader: {
        // fontWeight: theme.typography.fontWeightRegular,
        // fontSize: '0.7rem',
        // lineHeight: '1.4em',
        // color: '#6C747D'
      },
    },
    MuiDialogTitle: {
      root: {
        padding: theme.spacing(2),
        marginBottom: 0,
        borderBottom: `1px solid ${theme.palette.divider}`,
      },
    },
    MuiDialogContent: {
      root: {
        paddingTop: theme.spacing(2),
        paddingBottom: theme.spacing(2),
        paddingLeft: 20,
        paddingRight: 20,
      },
    },
    MuiDialogContentText: {
      root: {
        color: 'inherit',
        // fontSize: 'inherit'
      },
    },
    MuiDialogActions: {
      root: {},
    },
    MuiButtonBase: {
      root: {
        color: theme.palette.text.primary,
      },
    },
    MuiButton: {
      root: {
        fontSize: '0.7rem',
        padding: '0.6rem 1.2rem',
        minHeight: 34,
        borderRadius: 2,
        lineHeight: 'initial',
        '&:hover': {
          backgroundColor: fade(natural.gray, 0.12),
        },
      },
      colorInherit: {
        color: 'inherit',
        backgroundColor: 'inherit',
      },
      contained: {
        backgroundColor: gray[200],
        color: theme.palette.getContrastText(gray[200]),
        '&:hover': {
          backgroundColor: darken(gray[200], tonalOffset),
        },
      },
      sizeSmall: {
        fontSize: '0.65rem',
        padding: '0.5rem 0.6rem',
        minWidth: 48,
        minHeight: 26,
        '& svg': {
          height: 19,
          marginTop: -3,
          marginBottom: -3,
        },
      },
      sizeLarge: {
        fontSize: '0.9rem',
        padding: '0.9rem 2.4rem',
      },
    },
    MuiIconButton: {
      root: {
        padding: theme.spacing(1),
      },
    },
    MuiToolbar: {
      root: {
        minHeight: theme.mixins.toolbar.minHeight,
        [theme.breakpoints.up('sm')]: {
          minHeight: theme.mixins.toolbar.minHeight,
        },
      },
      gutters,
    },
    MuiList: {
      root: {
        backgroundColor: 'inherit',
      },
    },
    MuiListItem: {
      // gutters,
      root: {
        // height: 'auto'
        paddingTop: theme.spacing(1),
        paddingBottom: theme.spacing(1),
        '&$focusVisible': {
          backgroundColor: fade(natural.gray, 0.12),
        },
      },
    },
    MuiListItemIcon: {
      root: {
        marginRight: theme.spacing(1),
      },
    },
    MuiListSubheader: {
      root: {
        lineHeight: '3em',
        // paddingLeft: 0,
        // paddingRight: 0,
        paddingLeft: theme.spacing(2),
        paddingRight: theme.spacing(2),
        // fontWeight: theme.typography.fontWeightMedium,
        // fontSize: '0.75rem',
        [theme.breakpoints.up('sm')]: {
          // paddingLeft: 0,
          // paddingRight: 0,
          paddingLeft: theme.spacing(2),
          paddingRight: theme.spacing(2),
        },
      },
    },
    MuiListItemSecondaryAction: {
      root: {
        right: 0,
      },
    },
    MuiDrawer: {
      paper: {
        width: theme.standards.drawerWidth,
      },
    },
    MuiFormLabel: {
      root: {
        fontSize: 'inherit',
      },
    },
    MuiInput: {
      root: {
        fontSize: 'inherit',
      },
      underline: {
        '&:before': {
          borderBottomColor: bottomLineColor,
        },
        '&:hover:not($disabled):not($focused):not($error):before': {
          borderBottom: `1px solid ${theme.palette.text.primary}`,
        },
      },
      input: {
        padding: '6px 0',
      },
      // inputType: {
      //   height: 'inherit'
      // },
      multiline: {
        padding: 0,
      },
    },
    MuiInputLabel: {
      root: {
        fontSize: 'inherit',
      },
      shrink: {
        transform: 'translate(0, 1.5px) scale(0.85)',
        fontWeight: theme.typography.fontWeightRegular,
      },
    },
    MuiSelect: {
      selectMenu: {
        minHeight: '1em',
        lineHeight: '1em',
      },
      select: {
        paddingRight: 20,
      },
      icon: {
        top: 'calc(50% - 10px)',
        color: gray[500],
        width: 20,
        height: 20,
      },
    },
    MuiFormControlLabel: {
      root: {
        height: 24,
        marginLeft: -9,
      },
      label: {
        fontSize: 'inherit',
        fontWeight: fontWeightRegular,
      },
    },
    MuiFormGroup: {
      root: {
        'label + &': {
          marginTop: theme.spacing(2),
        },
      },
    },
    MuiStepLabel: {
      label: {
        fontSize: 'inherit',
        '&$active': {
          fontWeight: theme.typography.fontWeightRegular,
        },
        '&$completed': {
          fontWeight: theme.typography.fontWeightRegular,
        },
      },
    },
    MuiStepIcon: {
      root: {
        width: 24,
        height: 24,
      },
      text: {
        fontWeight: 400,
      },
    },
    MuiTooltip: {
      tooltip: {
        backgroundColor: theme.palette.common.white,
        // backgroundColor: gray[800],
        color: 'rgba(0, 0, 0, 0.87)',
        boxShadow: theme.shadows[1],
        fontWeight: theme.typography.fontWeightRegular,
        fontSize: theme.typography.pxToRem(12),
        padding: theme.spacing(1, 1.5),
      },
      popper: {
        pointerEvents: 'none',
      },
    },
    MuiMenuItem: {
      root: {
        ...theme.typography.overline,
        minHeight: 24,
      },
      gutters: {
        paddingLeft: theme.spacing(2),
        paddingRight: theme.spacing(2),
      },
      selected: {
        color: theme.palette.common.white,
      },
      dense: {
        ...theme.typography.overline,
      },
    },
    MuiChip: {
      root: {
        backgroundColor: gray[200],
      },
      clickable: {
        '&:hover, &:focus': {
          backgroundColor: emphasize(gray[200], 0.08),
        },
        '&:active': {
          backgroundColor: emphasize(gray[200], 0.12),
        },
      },
      deleteIcon: {
        color: 'inherit',
        opacity: 0.26,
      },
    },
    MuiPaper: {
      rounded: {
        borderRadius: theme.spacing(1 / 4),
      },
    },
    MuiSvgIcon: {
      root: {
        width: '0.75em',
        height: '0.75em',
      },
    },
  },
}

function createShadow (...px) {
  return [
    `${px[0]}px ${px[1]}px ${px[2]}px ${
      px[3]
    }px rgba(0, 0, 0, ${shadowKeyUmbraOpacity})`,
    `${px[4]}px ${px[5]}px ${px[6]}px ${
      px[7]
    }px rgba(0, 0, 0, ${shadowKeyPenumbraOpacity})`,
    `${px[8]}px ${px[9]}px ${px[10]}px ${
      px[11]
    }px rgba(0, 0, 0, ${shadowAmbientShadowOpacity})`,
  ].join(',')
}

// let theme = createtheme({
//   standards: {
//     colors: {
//       primary: {
//         'extraLight': '#FAFCF7',
//         'light': '#DCEDC8',
//         'main': '#689F38',
//         'dark': '#56852B',
//         'extraDark': '#355915',
//         'contrastText': 'rgba(255, 255, 255, 1)'
//       },
//       secondary: {
//         'extraLight': '#FFEEDB',
//         'light': '#FDD3A5',
//         'main': '#FF9800',
//         'dark': '#F57C00',
//         'extraDark': '#9F5100',
//         'contrastText': 'rgba(255, 255, 255, 1)'
//       },
//       error: {
//         'light': '#ffebee',
//         'main': '#f44336',
//         'dark': '#b71c1c'
//       },
//       success: {
//         'light': '#E6F8E0',
//         'main': '#689F38',
//         'dark': '#355915',
//         'contrastText': 'rgba(255, 255, 255, 1)'
//       },
//       grey: {
//         '50': '#FAFAFA',
//         '100': '#F5F5F5',
//         '200': '#EEEEEE',
//         '300': '#E0E0E0',
//         '400': '#BDBDBD',
//         '500': '#9E9E9E',
//         '600': '#757575',
//         '700': '#616161',
//         '800': '#424242',
//         '900': '#212121',
//         'A100': '#EEEEEE',
//         'A200': '#BDBDBD',
//         'A400': '#616161',
//         'A700': '#212121',
//         'contrastDefaultColor': 'light'
//       }
//     },
//     toolbarHeights: {
//       mobilePortrait: 56,
//       mobileLandscape: 48,
//       tabletDesktop: 64
//     },
//     tableRowHeight: 26,
//     listCellDense: {
//       height: 36,
//       lineHeight: '14px'
//     },
//     drawerWidth: 240,
//     fontFamily:
//       '-apple-system,system-ui,BlinkMacSystemFont,' +
//       '\'Segoe UI\',Roboto,\'Helvetica Neue\',Arial,sans-serif'
//   }
// })
//
// theme = {
//   ...theme,
//   overrides: {
//     ...theme.overrides,
//
//
//     MuiAppBar: {
//       root: {
//         paddingTop: 0,
//         paddingBottom: 0
//       }
//     },
//     MuiDrawer: {
//       paper: {
//         width: theme.standards.drawerWidth
//       }
//     },
//     MuiInput: {
//       disabled: {
//         outline: 'none'
//       }
//     },
//
//
//     GridLayout: {
//       headingPanel: {
//         background: theme.standards.colors.secondary[100],
//         fontSize: 14,
//         paddingTop: theme.spacing(1 / 2),
//         paddingBottom: theme.spacing(1 / 2),
//         paddingRigth: theme.spacing(3),
//         paddingLeft: theme.spacing(2),
//         height: 32,
//         whiteSpace: 'nowrap',
//         overflow: 'hidden'
//       },
//       footerPanel: {
//         position: 'absolute',
//         bottom: 0,
//         right: 0,
//         width: '100%',
//         padding: theme.spacing(1)
//       }
//     },
//     MuiTableRow: {
//       head: {
//         height: theme.standards.tableRowHeight,
//         background: theme.standards.colors.secondary[50]
//       }
//     },
//     TableHeaderCell: {
//       cell: {
//         fontWeight: 700,
//         paddingLeft: theme.spacing(2)
//       }
//     },
//     TableFilterCell: {
//       cell: {
//         paddingTop: 0,
//         paddingRight: 12,
//         paddingLeft: theme.spacing(2)
//       }
//     },
//     TableCell: {
//       cell: {
//         paddingLeft: theme.spacing(2)
//       }
//     },
//     MuiCheckbox: {
//       default: {
//         width: theme.standards.tableRowHeight,
//         height: theme.standards.tableRowHeight,
//         marginTop: 2
//       }
//     },
//     TableContainer: {
//       root: {
//         height: 'calc(100vh - 156px) !important',
//         [theme.breakpoints.up('sm')]: {
//           height: 'calc(100vh - 164px) !important'
//         }
//       }
//     },
//     TableSelectCell: {
//       cell: {
//         paddingLeft: theme.spacing(2)
//       },
//       checkbox: {
//         width: theme.standards.tableRowHeight,
//         height: theme.standards.tableRowHeight,
//         marginTop: 2
//       }
//     },
//     TableSelectAllCell: {
//       cell: {
//         paddingLeft: theme.spacing(2)
//       }
//     },
//     PageSizeSelector: {
//       pageSizeSelector: {
//         display: 'flex',
//         alignItems: 'center',
//         paddingBottom: 2,
//         color: theme.standards.colors.primary[900]
//       }
//     },
//
//     MuiList: {
//       root: {
//         padding: 0
//       },
//       padding: {
//         paddingTop: 2,
//         paddingBottom: 2,
//         paddingLeft: 2,
//         paddingRight: 2
//       }
//     },
//     MuiListItem: {
//       root: {
//         outline: 'none'
//       },
//       dense: {
//         height: theme.standards.listCellDense.height
//       }
//     },
//     MuiListItemText: {
//       textDense: {
//         lineHeight: theme.standards.listCellDense.lineHeight
//       }
//     }
//   },
//
//   palette: {
//     ...theme.palette,
//     ...theme.standards.colors
//   },
//   typography: {
//     ...theme.typography,
//     fontFamily: theme.standards.fontFamily
//   },
//   mixins: {
//     ...theme.mixins,
//     toolbar: {
//       minHeight: theme.standards.toolbarHeights.mobilePortrait,
//       [`${theme.breakpoints.up('xs')} and (orientation: landscape)`]: {
//         minHeight: theme.standards.toolbarHeights.mobileLandscape
//       },
//       [theme.breakpoints.up('sm')]: {
//         minHeight: theme.standards.toolbarHeights.tabletDesktop
//       }
//     }
//   }
// }

export default theme
