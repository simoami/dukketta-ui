import React from 'react'
import PropTypes from 'prop-types'
import { withStyles } from '@material-ui/core/styles'
import classnames from 'classnames'
import Typography from '@material-ui/core/Typography'
import HelpIcon from 'components/HelpIcon'
import Currency from 'components/Currency'
import { Consumer } from './ReportConfigContext'

const styles = theme => ({
  root: {
    backgroundColor: theme.palette.primary.main,
    borderBottom: `1px solid ${theme.palette.primary.light}`,
    display: 'table',
  },
  content: {
    paddingTop: theme.spacing(1 / 2),
    paddingBottom: theme.spacing(1 / 2),
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
    whiteSpace: 'nowrap',
    display: 'flex',
    alignItems: 'stretch',
  },
  title: {
    fontWeight: theme.typography.fontWeightRegular,
    color: theme.palette.common.white,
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
    minWidth: 70,
    fontWeight: theme.typography.fontWeightRegular,
    color: theme.palette.common.white,
  },
})

class GroupTotalRow extends React.PureComponent {
  getCells (config) {
    const { classes, data, cellClass } = this.props
    return data.map((value, index) => (
      <div
        key={`data-cell-${index}`}
        className={classnames(
          classes.column,
          typeof cellClass === 'function' ? cellClass(index) : ''
        )}
        style={{
          width: config.columnWidth,
        }}
      >
        <Currency currency={config.currency} value={value} noDecimals />
      </div>
    ))
  }

  render () {
    const { classes, title, description, titleWidth } = this.props
    return (
      <Consumer>
        {config => (
          <div className={classes.root}>
            <div className={classes.content}>
              <div
                className={classes.titleColumn}
                style={{ width: titleWidth }}
              >
                <Typography variant="body2" className={classes.title}>
                  {title}
                </Typography>
                {description && <HelpIcon text={description} />}
              </div>
              {this.getCells(config)}
            </div>
          </div>
        )}
      </Consumer>
    )
  }
}

GroupTotalRow.propTypes = {
  classes: PropTypes.object.isRequired,
  // children: PropTypes.oneOfType([
  //   PropTypes.arrayOf(PropTypes.node),
  //   PropTypes.node,
  // ]),
  title: PropTypes.string.isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  data: PropTypes.arrayOf(PropTypes.number),
}

GroupTotalRow.defaultProps = {
  titleWidth: 200,
  data: [],
}

export default withStyles(styles)(GroupTotalRow)
