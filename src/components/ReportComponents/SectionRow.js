import React                  from 'react';
import PropTypes              from 'prop-types';
import { withStyles }         from '@material-ui/core/styles';
import cn                     from 'classnames';

import Typography             from '@material-ui/core/Typography';
import Divider                from '@material-ui/core/Divider';
import HelpIcon               from 'components/HelpIcon';
import Currency               from 'components/Currency';
import { Consumer }           from './ReportConfigContext';

const styles = theme => ({
  root: {
    display: 'table'
  },
  content: {
    paddingTop: theme.spacing.unit,
    paddingBottom: theme.spacing.unit,
    paddingLeft: theme.spacing.unit,
    paddingRight: theme.spacing.unit,
    whiteSpace: 'nowrap'
  },
  title: {
    textTransform: 'uppercase',
    fontWeight: theme.typography.fontWeightRegular,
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
  column: {
    display: 'inline-block',
    textAlign: 'center',
    minWidth: 70
  },
  marginBottom: {
    marginTop: theme.spacing.unit * 2
  },
  primary: {
    backgroundColor: theme.standards.colors.gray[200]
  },
  secondary: {}
});

class SectionRow extends React.PureComponent {

  getCells(config) {
    const {classes, data} = this.props;
    return data.map((value, index) =>
      <div
        key={`data-cell-${index}`}
        className={classes.column}
        style={{
          width: config.columnWidth
        }}>
        <Currency currency={config.currency} value={value} noDecimals />
      </div>);
  }

  render() {

    const { classes, children, title, description, titleWidth, margin, variant } = this.props;

    return (
      <Consumer>
        {config =>
          <div className={cn(classes.root, {
            [classes.marginBottom]: margin
          })
          }>
            <div className={cn(classes.content, {
              [classes.primary]: variant === 'primary',
              [classes.secondary]: variant === 'secondary'
            })
            }>
              <div className={classes.titleColumn} style={{width: titleWidth}}>
                <Typography variant="body2" className={classes.title}>
                  {title}
                  {description && <HelpIcon text={description}/>}
                </Typography>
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

SectionRow.propTypes = {
  classes: PropTypes.object.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]),
  title: PropTypes.string.isRequired,
  titleWidth: PropTypes.number,
  description: PropTypes.string,
  data: PropTypes.arrayOf(PropTypes.number),
  margin: PropTypes.bool,
  variant: PropTypes.oneOf(['primary', 'secondary'])
};

SectionRow.defaultProps = {
  titleWidth: 200,
  margin: false,
  data: [],
  variant: 'primary'
};

export default withStyles(styles)(SectionRow);
