// noteNode.js — Annotation / comment node (no handles)

import { useState, useEffect, useRef } from 'react';
import { ACCENT_COLORS } from './nodeStyles';

const COLOR = ACCENT_COLORS.note;

export const NoteNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || 'Add a note...');
  const textareaRef = useRef(null);

  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = `${ta.scrollHeight}px`;
    }
  }, [text]);

  return (
    <div
      style={{
        minWidth: 200,
        maxWidth: 360,
        background: 'rgba(249,115,22,0.06)',
        border: `1px dashed ${COLOR}55`,
        borderRadius: '10px',
        fontFamily: "'DM Mono', monospace",
        boxShadow: `0 4px 20px rgba(249,115,22,0.08)`,
        position: 'relative',
      }}
    >
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        padding: '8px 12px 7px',
        borderBottom: `1px dashed ${COLOR}33`,
      }}>
        <span style={{ fontSize: '12px' }}>📝</span>
        <span style={{
          fontSize: '10px',
          fontWeight: '700',
          color: COLOR,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}>Note</span>
      </div>

      {/* Textarea */}
      <div style={{ padding: '10px 12px 12px' }}>
        <textarea
          ref={textareaRef}
          className="nodrag"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
          style={{
            width: '100%',
            background: 'transparent',
            border: 'none',
            color: `${COLOR}CC`,
            padding: '0',
            fontSize: '11px',
            fontFamily: "'DM Mono', monospace",
            outline: 'none',
            resize: 'none',
            overflow: 'hidden',
            boxSizing: 'border-box',
            lineHeight: '1.6',
          }}
        />
      </div>
    </div>
  );
};
