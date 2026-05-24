// draggableNode.js

export const DraggableNode = ({ type, label, icon, color = '#6C63FF' }) => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify({ nodeType })
    );
    event.dataTransfer.effectAllowed = 'move';
    event.target.style.opacity = '0.7';
  };

  return (
    <div
      className={type}
      draggable
      onDragStart={(e) => onDragStart(e, type)}
      onDragEnd={(e) => { e.target.style.opacity = '1'; }}
      style={{
        cursor: 'grab',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '6px 12px',
        borderRadius: '7px',
        background: '#191C2A',
        border: `1px solid #252840`,
        borderLeft: `3px solid ${color}`,
        fontFamily: "'DM Mono', monospace",
        transition: 'background 0.15s, transform 0.1s',
        userSelect: 'none',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.background = '#1F2235'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = '#191C2A'; }}
    >
      {icon && (
        <span style={{ fontSize: '12px', color, lineHeight: 1 }}>{icon}</span>
      )}
      <span style={{ fontSize: '11px', color: '#C9CADE', fontWeight: '600', letterSpacing: '0.05em' }}>
        {label}
      </span>
    </div>
  );
};