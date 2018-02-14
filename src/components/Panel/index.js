/**
 * Text Field - A common Text Field
 */

import React        from 'react';
import Paper        from 'material-ui/Paper';
import PropTypes    from 'prop-types';

/* component styles */
import { styles } from './styles.scss';

const Panel = ({children, elevation, square, ...props}) => {
  return (
    <div className={styles}>
      <Paper square={square} elevation={elevation} {...props}>
        {children}
      </Paper>
    </div>
  );
};

const PanelHeader = ({children, title, subtitle, ...props}) => {
  return (
    <div className="panel-header" {...props}>
      <div className="panel-header-row">
        <div className="panel-header-title">
          { title && <h2>{title}</h2> }
          { subtitle && <h4>{subtitle}</h4> }
        </div>
        { children &&
          <div className="panel-header-tools">
            {children}
          </div>
        }
      </div>
    </div>
  );
};

PanelHeader.propTypes = {
  square: PropTypes.string,
  elevation: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
};

Panel.defaultProps = {
  elevation: 2
};

PanelHeader.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string
};

export { Panel, PanelHeader };