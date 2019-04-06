import React                from 'react';
import PropTypes            from 'prop-types';

import { styles } from './styles.scss';

class PageLayout extends React.Component {

  defaultStyle = {
    margin: '0 auto',
    maxWidth: '100%'
  };

  defaultFluidStyle = {
    width: '100%'
  };

  render() {
    /* eslint-disable no-unused-vars */
    const { children, tagName, width, debug, fluid, alignItems, alignContent, justifyContent, ...rest } = this.props;

    const newChildren = passOn(children, [ProjectSidebar, Content], (child) => {
      return {
        debug: typeof child.props.debug === 'undefined'
          ? debug
          : child.props.debug
      };
    });

    let style = {
      ...rest.style,
      ...this.defaultFluidStyle,
      display: 'flex',
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: alignItems ||'stretch',
      alignContent,
      justifyContent
    };

    if (!fluid) {
      style = {
        ...style,
        ...this.defaultStyle,
        width: width || 960
      };
    }
    return React.createElement(tagName || 'div', { ...rest, style, className: styles }, newChildren);
  }

}

function passOn(children, ofTypes, process) {
  const response = React.Children.map(children,
    // Check to see if the child's component type is whitelisted,
    // and then process it.
    child => React.isValidElement(child) && ofTypes.includes(child.type)
      ? React.cloneElement(child, process(child))
      : child
  );
  return response;
}
PageLayout.propTypes = {
  className: PropTypes.string,
  tagName: PropTypes.string,
  debug: PropTypes.bool,
  fluid: PropTypes.bool,
  width: PropTypes.string,
  alignContent: PropTypes.string,
  alignItems: PropTypes.string,
  justifyContent: PropTypes.string
};

const ProjectSidebar = ({children, style, ...props}) => {
  const debugStyle = props.debug ? {
    backgroundColor: 'rgba(50, 50, 255, .1)',
    outline: '1px solid #fff'
  } : null;
  const newStyle = {
    ...style,
    ...debugStyle,
    display: 'block',
    boxSizing: 'border-box',
    padding: props.fluid ? '0' : '20px 0 20px 20px',
    width: props.width || 250
  };
  return (<div className="sidebar" style={newStyle}>{children}</div>);
};

const Content = ({children, style, ...props}) => {
  const debugStyle = props.debug ? {
    backgroundColor: 'rgba(50, 50, 255, .1)',
    outline: '1px solid #fff'
  } : null;
  const newStyle = {
    ...style,
    ...debugStyle,
    display: 'block',
    boxSizing: 'border-box',
    padding: props.fluid ? '0' : '20px',
    flex: props.flex || '1'
  };
  return (<div className="content" style={newStyle}>{children}</div>);
};


export { PageLayout, ProjectSidebar, Content };

