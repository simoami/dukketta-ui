import React from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
import cn from 'classnames'
import Typography from '@material-ui/core/Typography'
import Divider from '@material-ui/core/Divider'
import HelpIcon from 'components/HelpIcon'
import ExpandMore from '@material-ui/icons/ExpandMore'
import IconButton from '@material-ui/core/IconButton'
import FormattedNumeral from 'components/FormattedNumeral'
import { Consumer } from './ReportConfigContext'

const styles = theme => ({
  root: {
    display: 'table',
  },
  content: {
    paddingTop: theme.spacing(1),
    paddingBottom: theme.spacing(1),
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
    whiteSpace: 'nowrap',
  },
  title: {
    textTransform: 'uppercase',
    fontWeight: theme.typography.fontWeightRegular,
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    width: '100%',
    display: 'inline-block',
    verticalAlign: 'middle',
  },
  titleColumn: {
    display: 'inline-block',
    boxSizing: 'border-box',
    paddingLeft: theme.spacing(1),
  },
  column: {
    display: 'inline-block',
    textAlign: 'center',
    fontSize: theme.typography.body2.fontSize,
    minWidth: 70,
  },
  marginBottom: {
    marginTop: theme.spacing(2),
  },
  primary: {
    backgroundColor: theme.standards.colors.gray[200],
  },
  secondary: {},
  indentBase: {
    marginLeft: theme.spacing(2),
  },
  expandButton: {
    padding: theme.spacing(1 / 2),
    marginLeft: -theme.spacing(3.5),
    marginRight: theme.spacing(0.5),
  },
  icon: {
    transition: '.15s transform ease-in-out',
    width: 16,
    height: 16,
  },
  iconCollapsed: {
    transform: 'rotate(-90deg)',
  },
})

class SectionRow extends React.PureComponent {
  state = {
    expanded: false,
  };

  getCells (settings) {
    const { classes, data } = this.props
    return data.map((value, index) => (
      <div
        key={`data-cell-${index}`}
        className={classes.column}
        style={{
          width: settings.columnWidth,
        }}
      >
        <FormattedNumeral value={value} config={settings.config} />
      </div>
    ))
  }

  onExpandToggle = () => {
    this.setState({ expanded: !this.state.expanded })
  };

  render () {
    const {
      classes,
      children,
      title,
      description,
      titleWidth,
      margin,
      variant,
      collapsible,
    } = this.props
    const { expanded } = this.state

    const isLeaf = !children || children.length === 0

    return (
      <Consumer>
        {config => (
          <div
            className={cn(classes.root, {
              [classes.marginBottom]: margin,
            })}
          >
            <div
              className={cn(classes.content, {
                [classes.primary]: variant === 'primary',
                [classes.secondary]: variant === 'secondary',
              })}
            >
              <div
                className={classes.titleColumn}
                style={{ width: titleWidth }}
              >
                <div
                  className={cn({
                    [classes.indentBase]: collapsible && !isLeaf,
                  })}
                >
                  {collapsible && !isLeaf && (
                    <IconButton
                      className={classes.expandButton}
                      onClick={this.onExpandToggle}
                    >
                      <ExpandMore
                        className={cn(classes.icon, {
                          [classes.iconCollapsed]: !expanded,
                        })}
                      />
                    </IconButton>
                  )}
                  <Typography variant="body2" className={classes.title}>
                    {title}
                  </Typography>
                  {description && <HelpIcon text={description} />}
                </div>
              </div>
              {this.getCells(config)}
            </div>
            <Divider />
            {children}
          </div>
        )}
      </Consumer>
    )
  }
}

SectionRow.propTypes = {
  classes: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  title: PropTypes.string.isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  data: PropTypes.arrayOf(PropTypes.number),
  margin: PropTypes.bool,
  variant: PropTypes.oneOf(['primary', 'secondary']),
  collapsible: PropTypes.bool,
  // collapsed: PropTypes.bool,
}

SectionRow.defaultProps = {
  titleWidth: 200,
  margin: false,
  data: [],
  variant: 'primary',
}

export default withStyles(styles)(SectionRow)
