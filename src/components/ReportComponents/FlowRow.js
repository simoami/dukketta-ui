import React                  from 'react';
import PropTypes              from 'prop-types';
import { compose }            from 'recompose';
import { FormattedNumber }    from 'react-intl';
import { withStyles, withTheme } from '@material-ui/core/styles';
import { fade }               from '@material-ui/core/styles/colorManipulator';

import Tooltip                from '@material-ui/core/Tooltip';
import Typography             from '@material-ui/core/Typography';
import Divider                from '@material-ui/core/Divider';
import HelpIcon               from 'components/HelpIcon';
import FlowLabel              from 'components/FlowLabel';
import { Consumer }           from './ReportConfigContext';
import { Link }               from 'react-router-dom';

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
    width: '100%',
    display: 'inline-block',
    verticalAlign: 'middle'
  },
  titleColumn: {
    display: 'inline-block',
    boxSizing: 'border-box',
    paddingLeft: theme.spacing.unit
  },
  indentBase: {
    marginLeft: - theme.spacing.unit * 3 / 2
  },
  column: {
    display: 'inline-block',
    textAlign: 'center',
    minWidth: 70
  }
});

const indentSpacing = 24;

class FlowRow extends React.PureComponent {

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
      </div>
    );
  }

  render() {

    const { classes, flow, titleWidth, indent, theme, children } = this.props;

    return (
      <Consumer>
        {config =>
          <div className={classes.root} style={{
            backgroundColor: fade(theme.standards.colors.gray[300],indent * 0.3)
          }}>
            <div className={classes.content}>
              <div className={classes.titleColumn} style={{width: titleWidth}}>
                <div className={classes.indentBase} style={{paddingLeft: indent * indentSpacing}}>
                  <Link to={`/projects/${flow.projectId}/entity/${flow.entityId}/flow/${flow.id}`}>
                    <Typography variant="body2" className={classes.title}>
                      <Tooltip placement="top" title={flow.name}>
                        <FlowLabel type={flow.type} noTooltip>{flow.name || '–'}</FlowLabel>
                      </Tooltip>
                    </Typography>
                  </Link>
                  {flow.description && <HelpIcon text={flow.description} />}
                </div>
              </div>
              {this.getCells(config)}
            </div>
            <Divider/>
            {children}
          </div>
        }
      </Consumer>
    );
  }
}

FlowRow.propTypes = {
  classes: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]),
  flow: PropTypes.object.isRequired,
  titleWidth: PropTypes.number,
  indent: PropTypes.number,
  data: PropTypes.arrayOf(PropTypes.number)
};

FlowRow.defaultProps = {
  indent: 0,
  titleWidth: 200,
  data: []
};

export default compose(
  withTheme(),
  withStyles(styles)
)(FlowRow);
