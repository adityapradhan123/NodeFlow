// llmNode.js

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      icon="✦"
      nodeType="llm"
      inputs={[
        { id: 'system', label: 'system' },
        { id: 'prompt', label: 'prompt' },
      ]}
      outputs={[{ id: 'response', label: 'response' }]}
    >
      <p
        style={{
          margin: 0,
          fontSize: '11px',
          color: '#6B7280',
          fontFamily: "'DM Mono', monospace",
          lineHeight: 1.5,
        }}
      >
        Language model node.
        <br />
        Connect a system prompt and user prompt to get a response.
      </p>
    </BaseNode>
  );
};