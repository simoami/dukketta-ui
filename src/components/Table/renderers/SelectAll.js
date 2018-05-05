import React from 'react';
import PropTypes from 'prop-types';

const SelectAll = (props) => {
  return (
    <div className="table-checkbox-container checkbox-align">
      <input
        className="table-checkbox"
        type="checkbox"
        name="select-all-checkbox"
        id="select-all-checkbox"
        ref={props.inputRef}
        onChange={props.onChange}
      />
      <label htmlFor="select-all-checkbox" className="table-checkbox-label" />
    </div>
  );
};

SelectAll.propTypes = {
  onChange: PropTypes.func,
  inputRef: PropTypes.func
};

export default SelectAll;
