import React from 'react';
import PropTypes from 'prop-types';
import { Link, matchPath } from 'react-router-dom';

import Tab from '@material-ui/core/Tab';
import Tabs from '@material-ui/core/Tabs';

const RoutedTabs = ({ tabs }) => {
  const activeTab = tabs.findIndex(t =>
    matchPath(window.location.pathname, {
      path: t.path,
      exact: false,
      strict: false
    }),
  );
  return (
    <Tabs indicatorColor="primary" value={activeTab}>
      {tabs.map((tab, index) => (
        <Tab
          key={index}
          value={index}
          label={tab.label}
          component={Link}
          to={tab.path}
        />
      ))}
    </Tabs>
  );
};

RoutedTabs.propTypes = {
  tabs: PropTypes.arrayOf(
    PropTypes.shape({
      path: PropTypes.string.isRequired,
      label: PropTypes.node.isRequired
    }).isRequired,
  )
};

export default RoutedTabs;
