// inputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { sharedInputStyle, labelStyle, fieldGroupStyle } from './nodeStyles';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace('customInput-', 'input_')
  );
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Input"
      icon="→"
      nodeType="input"
      outputs={[{ id: 'value', label: 'value' }]}
    >
      <div style={fieldGroupStyle}>
        <div>
          <label style={labelStyle}>Name</label>
          <input
            className="nodrag"
            type="text"
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
            style={sharedInputStyle}
          />
        </div>
        <div>
          <label style={labelStyle}>Type</label>
          <select
            className="nodrag"
            value={inputType}
            onChange={(e) => setInputType(e.target.value)}
            style={sharedInputStyle}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
};