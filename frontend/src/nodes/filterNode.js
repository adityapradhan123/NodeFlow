// filterNode.js — Conditional routing with true/false outputs

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { sharedInputStyle, labelStyle, fieldGroupStyle } from './nodeStyles';

const OPERATORS = ['equals', 'not equals', 'contains', 'starts with', 'ends with', 'is empty', 'is not empty'];

export const FilterNode = ({ id, data }) => {
  const [field,    setField]    = useState(data?.field    || '');
  const [operator, setOperator] = useState(data?.operator || 'equals');
  const [value,    setValue]    = useState(data?.value    || '');

  const showValue = !['is empty', 'is not empty'].includes(operator);

  return (
    <BaseNode
      id={id}
      title="Filter"
      icon="⚡"
      nodeType="filter"
      inputs={[{ id: 'data', label: 'data' }]}
      outputs={[
        { id: 'true',  label: 'true'  },
        { id: 'false', label: 'false' },
      ]}
      minWidth={240}
    >
      <div style={fieldGroupStyle}>
        <div>
          <label style={labelStyle}>Field</label>
          <input
            className="nodrag"
            type="text"
            value={field}
            onChange={(e) => setField(e.target.value)}
            style={sharedInputStyle}
            placeholder="field name"
          />
        </div>
        <div>
          <label style={labelStyle}>Operator</label>
          <select
            className="nodrag"
            value={operator}
            onChange={(e) => setOperator(e.target.value)}
            style={sharedInputStyle}
          >
            {OPERATORS.map((op) => (
              <option key={op} value={op}>{op}</option>
            ))}
          </select>
        </div>
        {showValue && (
          <div>
            <label style={labelStyle}>Value</label>
            <input
              className="nodrag"
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              style={sharedInputStyle}
              placeholder="compare value"
            />
          </div>
        )}
      </div>
    </BaseNode>
  );
};
