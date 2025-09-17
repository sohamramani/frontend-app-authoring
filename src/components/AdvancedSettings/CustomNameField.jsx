import React from 'react';
import PropTypes from 'prop-types';
import { Form, FormControl, FormGroup } from '@openedx/paragon';

/**
 * CustomNameField
 * Renders an input for editing the "custom_name" advanced setting.
 *
 * Props:
 * - value: string (current value of custom_name)
 * - onChange: function (newValue: string) => void
 */
export default function CustomNameField({ value, onChange }) {
  return (
    <FormGroup controlId="customNameField">
      <Form.Label>Custom Name</Form.Label>
      <FormControl
        type="text"
        value={value || ''}
        placeholder="Optional custom course name"
        onChange={(e) => onChange(e.target.value)}
      />
      <Form.Text className="text-muted">
        This is an optional short name shown in Schedule &amp; Details.
      </Form.Text>
    </FormGroup>
  );
}

CustomNameField.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
};