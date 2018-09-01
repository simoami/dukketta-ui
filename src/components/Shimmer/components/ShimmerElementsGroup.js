import React, {Component} from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import ShimmerLine from './ShimmerLine';
import ShimmerCircle from './ShimmerCircle';
import ShimmerGap from './ShimmerGap';

const styles = () => ({
  root: {
    display: 'flex',
    alignItems: 'center'
  }
});

const defaultHeights = {
  /**
   * Default height of the line element when not provided by user: 16px
   */
  line: 16,

  /**
   * Default height of the gap element when not provided by user: 16px
   */
  gap: 16,

  /**
   * Default height of the circle element when not provided by user: 24px
   */
  circle: 24
};

class ShimmerElementsGroup extends Component {

  findMaxElementHeight = (elements) => {

    const itemsDefaulted = elements.map(
      (elem) => {
        switch (elem.type) {
          case 'circle':
            if (!elem.height) {
              elem.height = defaultHeights.circle;
            }
            break;
          case 'line':
            if (!elem.height) {
              elem.height = defaultHeights.line;
            }
            break;
          case 'gap':
            if (!elem.height) {
              elem.height = defaultHeights.gap;
            }
            break;
        }
        return elem;
      }
    );

    const rowHeight = itemsDefaulted.reduce((acc, next) => {
      return next.height ? (next.height > acc ? next.height : acc) : acc;
    }, 0);

    return rowHeight;
  };

  getBorderStyles = (elem, rowHeight) => {

    const elemHeight = elem.height;
    const dif = rowHeight && elemHeight ? rowHeight - elemHeight : 0;

    let borderStyle;

    if (!elem.verticalAlign || elem.verticalAlign === 'center') {
      borderStyle = {
        borderBottomWidth: `${dif ? Math.floor(dif / 2) : 0}px`,
        borderTopWidth: `${dif ? Math.ceil(dif / 2) : 0}px`
      };
    } else if (elem.verticalAlign && elem.verticalAlign === 'top') {
      borderStyle = {
        borderBottomWidth: `${dif ? dif : 0}px`,
        borderTopWidth: '0px'
      };
    } else if (elem.verticalAlign && elem.verticalAlign === 'bottom') {
      borderStyle = {
        borderBottomWidth: '0px',
        borderTopWidth: `${dif ? dif : 0}px`
      };
    }

    return { ...borderStyle };
  };


  getRenderedElements = (shimmerElements, rowHeight) => {

    const { backgroundColor } = this.props;

    const renderedElements = shimmerElements ? (
      shimmerElements.map(
        (elem, index) => {
          const { type, ...filteredElem } = elem;
          switch (type) {
            case 'circle':
              return <ShimmerCircle key={index} {...filteredElem} backgroundColor={backgroundColor} style={this.getBorderStyles(elem, rowHeight)} />;
            case 'gap':
              return <ShimmerGap key={index} {...filteredElem} backgroundColor={backgroundColor} style={this.getBorderStyles(elem, rowHeight)} />;
            case 'line':
              return <ShimmerLine key={index} {...filteredElem} backgroundColor={backgroundColor} style={this.getBorderStyles(elem, rowHeight)} />;
          }
        }
      )
    ) : (
      <ShimmerLine
        height={defaultHeights.line}
        style={{
          borderWidth: 0
        }} />
    );

    return renderedElements;
  };


  render() {

    let {classes, flexWrap, rowHeight, width, shimmerElements} = this.props;
    const height = rowHeight ? rowHeight : this.findMaxElementHeight(shimmerElements ? shimmerElements : []);

    return (
      <div
        className={classes.root}
        style={{
          flexWrap: flexWrap ? 'wrap' : 'nowrap',
          width: width ? width : '100%'
        }}
      >
        {this.getRenderedElements(shimmerElements, height)}

      </div>
    );
  }
}

ShimmerElementsGroup.propTypes = {
  classes: PropTypes.object.isRequired,
  componentRef: PropTypes.element,
  rowHeight: PropTypes.number,
  shimmerElements: PropTypes.arrayOf(PropTypes.object, PropTypes.element),
  flexWrap: PropTypes.bool,
  width: PropTypes.string,
  backgroundColor: PropTypes.string
};
ShimmerElementsGroup.defaultProps = {
  flexWrap: false
};

export default withStyles(styles)(ShimmerElementsGroup);
