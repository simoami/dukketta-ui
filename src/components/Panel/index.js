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

  const titleContent = typeof title === 'function' ? title() : title;
  const subtitleContent = typeof subtitle === 'function' ? subtitle() : subtitle;
  return (
    <div className="panel-header" {...props}>
      <div className="panel-header-row">
        <div className="panel-header-left">
          { titleContent && <div className="panel-header-title">{titleContent}</div> }
          { subtitleContent && <div className="panel-header-subtitle">{subtitleContent}</div> }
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
  subtitle: PropTypes.oneOfType([PropTypes.string, PropTypes.func])
};

export { Panel, PanelHeader };