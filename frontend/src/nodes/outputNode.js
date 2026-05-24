// outputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { sharedInputStyle, labelStyle, fieldGroupStyle } from './nodeStyles';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace('customOutput-', 'output_')
  );
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      icon="←"
      nodeType="output"
      inputs={[{ id: 'value', label: 'value' }]}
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
            value={outputType}
            onChange={(e) => setOutputType(e.target.value)}
            style={sharedInputStyle}
          >
            <option value="Text">Text</option>
            <option value="Image">Image</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
};