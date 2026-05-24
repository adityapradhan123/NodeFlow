// BaseNode.js — Core node abstraction for all node types
// Usage:
//   <BaseNode id={id} title="My Node" icon="⚡" nodeType="api"
//             inputs={[{ id: 'in', label: 'input' }]}
//             outputs={[{ id: 'out', label: 'output' }]}>
//     {/* custom content */}
//   </BaseNode>

import { Handle, Position } from 'reactflow';
import { ACCENT_COLORS, handleStyle } from './nodeStyles';

export const BaseNode = ({
  id,
  title,
  icon,
  inputs = [],   // [{ id: string, label?: string }]
  outputs = [],  // [{ id: string, label?: string }]
  children,
  nodeType = 'default',
  accentColor,
  minWidth = 220,
  style = {},
}) => {
  const color = accentColor || ACCENT_COLORS[nodeType] || ACCENT_COLORS.default;

  const getHandleTop = (index, total) =>
    total === 1 ? '50%' : `${((index + 1) / (total + 1)) * 100}%`;

  return (
    <div
      style={{
        minWidth,
        background: 'linear-gradient(160deg, #191C2A 0%, #111420 100%)',
        border: '1px solid #252840',
        borderLeft: `3px solid ${color}`,
        borderRadius: '10px',
        fontFamily: "'DM Mono', monospace",
        boxShadow: '0 6px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03)',
        position: 'relative',
        ...style,
      }}
    >
      {/* ── Input Handles (left side) ── */}
      {inputs.map((handle, i) => {
        const top = getHandleTop(i, inputs.length);
        return (
          <div key={handle.id}>
            <Handle
              type="target"
              position={Position.Left}
              id={`${id}-${handle.id}`}
              style={{ top, ...handleStyle(color) }}
            />
            {handle.label && (
              <span
                style={{
                  position: 'absolute',
                  left: 14,
                  top: `calc(${top} - 7px)`,
                  fontSize: '9px',
                  color: '#6B7280',
                  fontFamily: "'DM Mono', monospace",
                  pointerEvents: 'none',
                  letterSpacing: '0.03em',
                }}
              >
                {handle.label}
              </span>
            )}
          </div>
        );
      })}

      {/* ── Header ── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '7px',
          padding: '9px 14px 8px',
          borderBottom: '1px solid #252840',
        }}
      >
        {icon && (
          <span style={{ fontSize: '13px', lineHeight: 1 }}>{icon}</span>
        )}
        <span
          style={{
            fontSize: '10px',
            fontWeight: '700',
            color: '#C9CADE',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontFamily: "'DM Mono', monospace",
          }}
        >
          {title}
        </span>
        {/* Status dot */}
        <div
          style={{
            marginLeft: 'auto',
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: color,
            boxShadow: `0 0 8px ${color}`,
          }}
        />
      </div>

      {/* ── Content ── */}
      <div style={{ padding: '10px 14px 13px' }}>{children}</div>

      {/* ── Output Handles (right side) ── */}
      {outputs.map((handle, i) => {
        const top = getHandleTop(i, outputs.length);
        return (
          <div key={handle.id}>
            <Handle
              type="source"
              position={Position.Right}
              id={`${id}-${handle.id}`}
              style={{ top, ...handleStyle(color) }}
            />
            {handle.label && (
              <span
                style={{
                  position: 'absolute',
                  right: 14,
                  top: `calc(${top} - 7px)`,
                  fontSize: '9px',
                  color: '#6B7280',
                  fontFamily: "'DM Mono', monospace",
                  pointerEvents: 'none',
                  letterSpacing: '0.03em',
                  textAlign: 'right',
                }}
              >
                {handle.label}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};