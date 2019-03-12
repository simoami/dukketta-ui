import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles, withTheme  } from '@material-ui/core/styles';
import classNames             from 'classnames';
import { compose }            from 'recompose';
import Collapse               from '@material-ui/core/Collapse';
import ExpandMore             from '@material-ui/icons/ExpandMore';
import IconButton             from '@material-ui/core/IconButton';
import { fade } from '@material-ui/core/styles/colorManipulator';

import Typography             from '@material-ui/core/Typography';
import Divider                from '@material-ui/core/Divider';
import HelpIcon               from 'components/HelpIcon';
import { FormattedNumber }    from 'react-intl';
import { Consumer }           from './ReportConfigContext';


const styles = theme => ({
  root: {
    display: 'table'
  },
  content: {
    paddingTop: theme.spacing.unit / 2,
    paddingBottom: theme.spacing.unit / 2,
    paddingLeft: theme.spacing.unit,
    paddingRight: theme.spacing.unit,
    whiteSpace: 'nowrap'
  },
  title: {
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    width: 'calc(100% - 16px)',
    display: 'inline-block',
    verticalAlign: 'middle'
  },
  titleColumn: {
    display: 'inline-block',
    boxSizing: 'border-box',
    paddingLeft: theme.spacing.unit
  },
  column: {
    display: 'inline-block',
    textAlign: 'center',
    minWidth: 70
  },
  indentBase: {
    marginLeft: theme.spacing.unit * 2
  },
  expandButton: {
    padding: theme.spacing.unit / 2,
    marginLeft: -theme.spacing.unit * 7/2,
    marginRight: theme.spacing.unit / 2
  },
  icon: {
    transition: '.15s transform ease-in-out',
    width: 16,
    height: 16
  },
  iconCollapsed: {
    transform: 'rotate(-90deg)'
  }
});

const indentSpacing = 24;

class DataRow extends React.PureComponent {

  state = {
    expanded: false
  };

  getCells(config) {
    const {classes, data} = this.props;
    return data.map((value, index) =>
      <div
        key={`data-cell-${index}`}
        className={classes.column}
        style={{
          width: config.columnWidth
        }}>
        <FormattedNumber format="currency-report-no-symbol" value={value} />
      </div>);
  }

  onExpandToggle = () => {
    this.setState({ expanded: !this.state.expanded });
  };

  render() {

    const { classes, title, description, titleWidth, indent, theme, children } = this.props;
    const { expanded } = this.state;
    const isLeaf = !children || children.length === 0;

    return (
      <Consumer>
        {config =>
          <div className={classes.root} style={{
            backgroundColor: fade(theme.standards.colors.gray[300],indent * 0.2)
          }}>
            <div className={classes.content}>
              <div className={classes.titleColumn} style={{width: titleWidth}}>
                <div className={classes.indentBase} style={{paddingLeft: indent * indentSpacing}}>
                  {!isLeaf &&
                    <IconButton className={classes.expandButton} onClick={this.onExpandToggle}>
                      <ExpandMore className={classNames(classes.icon, { [classes.iconCollapsed]: !expanded })} />
                    </IconButton> }
                  <Typography variant="body2" className={classes.title}>{title}</Typography>
                  {description && <HelpIcon text={description} />}
                </div>
              </div>
              {this.getCells(config)}
            </div>
            <Divider/>
            <Collapse in={expanded} timeout="auto" unmountOnExit>
              {children}
            </Collapse>
          </div>
        }
      </Consumer>
    );
  }
}

DataRow.propTypes = {
  classes: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]),
  title: PropTypes.string.isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  indent: PropTypes.number,
  data: PropTypes.arrayOf(PropTypes.number)
};

DataRow.defaultProps = {
  indent: 0,
  titleWidth: 200,
  data: []
};

export default compose(
  withTheme(),
  withStyles(styles)
)(DataRow);
