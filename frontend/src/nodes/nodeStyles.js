// nodeStyles.js — shared design tokens for all nodes

export const ACCENT_COLORS = {
  input:         '#10B981',  // emerald
  output:        '#F59E0B',  // amber
  llm:           '#8B5CF6',  // violet
  text:          '#3B82F6',  // blue
  api:           '#EF4444',  // red
  filter:        '#06B6D4',  // cyan
  promptTemplate:'#EC4899',  // pink
  dataTransform: '#84CC16',  // lime
  note:          '#F97316',  // orange
  merge:         '#A78BFA',  // purple-light
  default:       '#6C63FF',  // indigo
};

export const sharedInputStyle = {
  width: '100%',
  background: '#0A0C14',
  border: '1px solid #2D3148',
  borderRadius: '6px',
  color: '#E8E9F3',
  padding: '5px 8px',
  fontSize: '11px',
  fontFamily: "'DM Mono', monospace",
  outline: 'none',
  boxSizing: 'border-box',
  transition: 'border-color 0.2s',
};

export const labelStyle = {
  fontSize: '10px',
  color: '#6B7280',
  display: 'block',
  marginBottom: '4px',
  fontFamily: "'DM Mono', monospace",
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
};

export const fieldGroupStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
};

export const handleStyle = (color) => ({
  width: 10,
  height: 10,
  background: color,
  border: '2px solid #0A0C14',
  borderRadius: '50%',
  boxShadow: `0 0 6px ${color}55`,
});
