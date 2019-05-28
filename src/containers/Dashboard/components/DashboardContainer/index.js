import React from 'react';
import PropTypes from 'prop-types';

import Grid from '@material-ui/core/Grid';

import WidgetContainer from '../WidgetContainer';

const DashboardContainer = ({ widgets }) => {
  const sizeToBreakpointMapping = {
    xs: {
      lg: 3,
      md: 6,
      sm: 6,
      xs: 12,
    },
    s: {
      lg: 4,
      md: 6,
      sm: 6,
      xs: 12,
    },
    m: {
      lg: 6,
      md: 12,
      sm: 12,
      xs: 12,
    },
    l: {
      lg: 12,
      md: 12,
      sm: 12,
      xs: 12,
    },
  };

  return (
    <Grid container spacing={24}>
      {widgets.map(widget => {
        return (
          <Grid item {...sizeToBreakpointMapping[widget.size]} key={widget.id}>
            <WidgetContainer
              title={widget.title}
              subtitle={widget.subtitle}
              description={widget.description}
              component={widget.component}
            />
          </Grid>
        );
      })}
    </Grid>
  );
};

DashboardContainer.propTypes = {
  widgets: PropTypes.arrayOf(
    PropTypes.shape({
      size: PropTypes.oneOf(['xs', 's', 'm', 'l']).isRequired,
      title: PropTypes.string,
      subtitle: PropTypes.string,
      description: PropTypes.string,
      component: PropTypes.string.isRequired
    }),
  ).isRequired
};

export default DashboardContainer;
