// toolbar.js

import { DraggableNode } from './draggableNode';

const NODES = [
  { type: 'customInput',    label: 'Input',     icon: '→',  color: '#10B981' },
  { type: 'customOutput',   label: 'Output',    icon: '←',  color: '#F59E0B' },
  { type: 'llm',            label: 'LLM',       icon: '✦',  color: '#8B5CF6' },
  { type: 'text',           label: 'Text',      icon: 'T',  color: '#3B82F6' },
  { type: 'api',            label: 'API',       icon: '⇄',  color: '#EF4444' },
  { type: 'filter',         label: 'Filter',    icon: '⚡', color: '#06B6D4' },
  { type: 'promptTemplate', label: 'Prompt',    icon: '✎',  color: '#EC4899' },
  { type: 'dataTransform',  label: 'Transform', icon: '⇌',  color: '#84CC16' },
  { type: 'note',           label: 'Note',      icon: '📝', color: '#F97316' },
];

export const PipelineToolbar = () => {
  return (
    <div
      style={{
        padding: '12px 20px',
        background: '#0F1117',
        borderBottom: '1px solid #1E2136',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
      }}
    >
      <span
        style={{
          fontSize: '11px',
          color: '#4B5280',
          fontFamily: "'DM Mono', monospace",
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}
      >
        Nodes
      </span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {NODES.map((node) => (
          <DraggableNode
            key={node.type}
            type={node.type}
            label={node.label}
            icon={node.icon}
            color={node.color}
          />
        ))}
      </div>
    </div>
  );
};