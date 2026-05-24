// dataTransformNode.js — Apply a transformation operation to data

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { sharedInputStyle, labelStyle, fieldGroupStyle } from './nodeStyles';

const OPERATIONS = [
  'uppercase',
  'lowercase',
  'trim',
  'parse JSON',
  'stringify JSON',
  'base64 encode',
  'base64 decode',
  'reverse',
  'extract numbers',
];

export const DataTransformNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'uppercase');

  const opDescriptions = {
    'uppercase':       'Converts text to UPPERCASE',
    'lowercase':       'Converts text to lowercase',
    'trim':            'Removes leading/trailing whitespace',
    'parse JSON':      'Parses a JSON string into an object',
    'stringify JSON':  'Converts an object to a JSON string',
    'base64 encode':   'Encodes text to Base64',
    'base64 decode':   'Decodes Base64 to text',
    'reverse':         'Reverses the string',
    'extract numbers': 'Extracts all numbers from text',
  };

  return (
    <BaseNode
      id={id}
      title="Transform"
      icon="⇌"
      nodeType="dataTransform"
      inputs={[{ id: 'input', label: 'input' }]}
      outputs={[{ id: 'output', label: 'output' }]}
      minWidth={230}
    >
      <div style={fieldGroupStyle}>
        <div>
          <label style={labelStyle}>Operation</label>
          <select
            className="nodrag"
            value={operation}
            onChange={(e) => setOperation(e.target.value)}
            style={sharedInputStyle}
          >
            {OPERATIONS.map((op) => (
              <option key={op} value={op}>{op}</option>
            ))}
          </select>
        </div>
        <p style={{
          margin: 0,
          fontSize: '10px',
          color: '#6B7280',
          fontFamily: "'DM Mono', monospace",
          lineHeight: 1.5,
          fontStyle: 'italic',
        }}>
          {opDescriptions[operation]}
        </p>
      </div>
    </BaseNode>
  );
};
