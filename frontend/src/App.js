// App.js

import { PipelineToolbar } from './toolbar';
import { PipelineUI }      from './ui';
import { SubmitButton }    from './submit';

// Global styles injected once
const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #0A0C14;
    color: #E8E9F3;
    font-family: 'DM Mono', monospace;
    -webkit-font-smoothing: antialiased;
  }

  /* React Flow edge/control overrides */
  .react-flow__edge-path { stroke: #3D4466 !important; stroke-width: 2 !important; }
  .react-flow__edge.animated path { stroke-dasharray: 5; animation: dashdraw 0.5s linear infinite; }
  .react-flow__controls-button {
    background: #191C2A !important;
    border-color: #252840 !important;
    color: #8B8FA8 !important;
    fill: #8B8FA8 !important;
  }
  .react-flow__controls-button:hover { background: #252840 !important; }

  /* Input / select focus glow */
  input:focus, select:focus, textarea:focus {
    border-color: #6C63FF !important;
    box-shadow: 0 0 0 2px rgba(108,99,255,0.15);
  }
`;

function App() {
  return (
    <>
      <style>{globalStyle}</style>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
        <PipelineToolbar />
        <PipelineUI />
        <SubmitButton />
      </div>
    </>
  );
}

export default App;