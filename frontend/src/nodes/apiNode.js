// apiNode.js — Makes HTTP API requests

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { sharedInputStyle, labelStyle, fieldGroupStyle } from './nodeStyles';

const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

const methodColors = {
  GET:    '#10B981',
  POST:   '#3B82F6',
  PUT:    '#F59E0B',
  PATCH:  '#8B5CF6',
  DELETE: '#EF4444',
};

export const ApiNode = ({ id, data }) => {
  const [url, setUrl]       = useState(data?.url || 'https://api.example.com/');
  const [method, setMethod] = useState(data?.method || 'GET');

  return (
    <BaseNode
      id={id}
      title="API Request"
      icon="⇄"
      nodeType="api"
      inputs={[{ id: 'body', label: 'body' }]}
      outputs={[
        { id: 'response', label: 'response' },
        { id: 'error',    label: 'error' },
      ]}
    >
      <div style={fieldGroupStyle}>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-end' }}>
          <div style={{ flex: '0 0 70px' }}>
            <label style={labelStyle}>Method</label>
            <select
              className="nodrag"
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              style={{
                ...sharedInputStyle,
                color: methodColors[method] || '#E8E9F3',
                fontWeight: '700',
              }}
            >
              {METHODS.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label style={labelStyle}>URL</label>
            <input
              className="nodrag"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              style={sharedInputStyle}
              placeholder="https://..."
            />
          </div>
        </div>
      </div>
    </BaseNode>
  );
};
