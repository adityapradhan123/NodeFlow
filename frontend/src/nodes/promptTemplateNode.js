// promptTemplateNode.js — Prompt template with role and template text

import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';
import { sharedInputStyle, labelStyle, fieldGroupStyle } from './nodeStyles';

const ROLES = ['system', 'user', 'assistant'];

export const PromptTemplateNode = ({ id, data }) => {
  const [role,     setRole]     = useState(data?.role     || 'user');
  const [template, setTemplate] = useState(data?.template || 'You are a helpful assistant.\n\nContext: {{context}}\n\nQuestion: {{question}}');
  const textareaRef = useRef(null);

  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = `${ta.scrollHeight}px`;
    }
  }, [template]);

  const roleColors = { system: '#8B5CF6', user: '#EC4899', assistant: '#10B981' };

  return (
    <BaseNode
      id={id}
      title="Prompt Template"
      icon="✎"
      nodeType="promptTemplate"
      inputs={[
        { id: 'context',  label: 'context'  },
        { id: 'question', label: 'question' },
      ]}
      outputs={[{ id: 'prompt', label: 'prompt' }]}
      minWidth={260}
    >
      <div style={fieldGroupStyle}>
        <div>
          <label style={labelStyle}>Role</label>
          <select
            className="nodrag"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{ ...sharedInputStyle, color: roleColors[role] || '#E8E9F3', fontWeight: '700' }}
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={labelStyle}>Template</label>
          <textarea
            ref={textareaRef}
            className="nodrag"
            value={template}
            onChange={(e) => setTemplate(e.target.value)}
            rows={3}
            style={{
              ...sharedInputStyle,
              resize: 'none',
              overflow: 'hidden',
              lineHeight: '1.6',
              padding: '6px 8px',
            }}
          />
        </div>
      </div>
    </BaseNode>
  );
};
