// textNode.js
// Part 3: auto-resizing textarea + dynamic {{ variable }} handles

import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import { ACCENT_COLORS, handleStyle, labelStyle } from './nodeStyles';

const COLOR = ACCENT_COLORS.text;

/** Extract unique valid JS variable names from {{ varName }} patterns */
const extractVariables = (text) => {
  const regex = /\{\{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\}\}/g;
  const seen = new Set();
  let match;
  while ((match = regex.exec(text)) !== null) {
    seen.add(match[1]);
  }
  return Array.from(seen);
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  // Update variable handles whenever text changes
  useEffect(() => {
    setVariables(extractVariables(currText));
  }, [currText]);

  // Auto-resize textarea height
  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = `${ta.scrollHeight}px`;
    }
  }, [currText]);

  return (
    <div
      style={{
        minWidth: 220,
        maxWidth: 420,
        background: 'linear-gradient(160deg, #191C2A 0%, #111420 100%)',
        border: '1px solid #252840',
        borderLeft: `3px solid ${COLOR}`,
        borderRadius: '10px',
        fontFamily: "'DM Mono', monospace",
        boxShadow: '0 6px 32px rgba(0,0,0,0.5)',
        position: 'relative',
      }}
    >
      {/* Dynamic input handles — one per {{ variable }} */}
      {variables.map((varName, i) => {
        const top =
          variables.length === 1
            ? '50%'
            : `${((i + 1) / (variables.length + 1)) * 100}%`;
        return (
          <div key={varName}>
            <Handle
              type="target"
              position={Position.Left}
              id={`${id}-${varName}`}
              style={{ top, ...handleStyle(COLOR) }}
            />
            <span
              style={{
                position: 'absolute',
                left: 14,
                top: `calc(${top} - 7px)`,
                fontSize: '9px',
                color: '#6B7280',
                fontFamily: "'DM Mono', monospace",
                pointerEvents: 'none',
              }}
            >
              {varName}
            </span>
          </div>
        );
      })}

      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '7px',
          padding: '9px 14px 8px',
          borderBottom: '1px solid #252840',
        }}
      >
        <span style={{ fontSize: '13px' }}>T</span>
        <span
          style={{
            fontSize: '10px',
            fontWeight: '700',
            color: '#C9CADE',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          Text
        </span>
        <div
          style={{
            marginLeft: 'auto',
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: COLOR,
            boxShadow: `0 0 8px ${COLOR}`,
          }}
        />
      </div>

      {/* Content */}
      <div style={{ padding: '10px 14px 13px' }}>
        <label style={labelStyle}>Text</label>
        <textarea
          ref={textareaRef}
          className="nodrag"
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          rows={1}
          style={{
            width: '100%',
            background: '#0A0C14',
            border: '1px solid #2D3148',
            borderRadius: '6px',
            color: '#E8E9F3',
            padding: '6px 8px',
            fontSize: '11px',
            fontFamily: "'DM Mono', monospace",
            outline: 'none',
            resize: 'none',
            overflow: 'hidden',
            boxSizing: 'border-box',
            lineHeight: '1.6',
            transition: 'border-color 0.2s',
            minWidth: '180px',
          }}
        />

        {/* Variable badge pills */}
        {variables.length > 0 && (
          <div
            style={{
              marginTop: '8px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '4px',
            }}
          >
            {variables.map((v) => (
              <span
                key={v}
                style={{
                  fontSize: '9px',
                  background: 'rgba(59,130,246,0.12)',
                  color: COLOR,
                  padding: '2px 7px',
                  borderRadius: '4px',
                  border: `1px solid rgba(59,130,246,0.25)`,
                  fontFamily: "'DM Mono', monospace",
                }}
              >
                {`{{${v}}}`}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ top: '50%', ...handleStyle(COLOR) }}
      />
    </div>
  );
};