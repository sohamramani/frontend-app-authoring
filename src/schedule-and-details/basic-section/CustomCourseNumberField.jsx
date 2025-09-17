import React from 'react';
import PropTypes from 'prop-types';

export default function CustomCourseNumberField({ value, onChange }) {
  return (
    <li>
      <h4 className="mb-0 text-black">Custom course number</h4>
      <span className="small text-black">
        <input
          id="custom-course-number"
          type="text"
          className="form-control"
          value={value || ''}
          placeholder="Optional custom course number"
          onChange={(e) => onChange(e.target.value, 'customCourseNumber')}
        />
      </span>
    </li>
  );
}

CustomCourseNumberField.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};