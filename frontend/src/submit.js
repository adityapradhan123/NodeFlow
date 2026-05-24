// submit.js — Part 4: sends pipeline to backend and shows result alert

import { useStore } from './store';
import { shallow } from 'zustand/shallow';

export const SubmitButton = () => {
  const { nodes, edges } = useStore(
    (state) => ({ nodes: state.nodes, edges: state.edges }),
    shallow
  );

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const { num_nodes, num_edges, is_dag } = await response.json();

      alert(
        `Pipeline Analysis\n` +
        `─────────────────\n` +
        `Nodes : ${num_nodes}\n` +
        `Edges : ${num_edges}\n` +
        `Is DAG: ${is_dag ? '✓ Yes' : '✗ No (contains cycle)'}`
      );
    } catch (err) {
      alert(`Error: ${err.message}\n\nMake sure the backend is running:\nuvicorn main:app --reload`);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        background: '#0A0C14',
        borderTop: '1px solid #1E2136',
      }}
    >
      <button
        onClick={handleSubmit}
        style={{
          padding: '10px 36px',
          background: 'linear-gradient(135deg, #6C63FF, #4F46E5)',
          color: '#fff',
          border: 'none',
          borderRadius: '8px',
          fontSize: '12px',
          fontWeight: '700',
          fontFamily: "'DM Mono', monospace",
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(108,99,255,0.4)',
          transition: 'transform 0.1s, box-shadow 0.2s',
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-1px)';
          e.target.style.boxShadow = '0 6px 24px rgba(108,99,255,0.55)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 4px 20px rgba(108,99,255,0.4)';
        }}
        onMouseDown={(e) => { e.target.style.transform = 'translateY(1px)'; }}
        onMouseUp={(e)   => { e.target.style.transform = 'translateY(-1px)'; }}
      >
        Submit Pipeline
      </button>
    </div>
  );
};