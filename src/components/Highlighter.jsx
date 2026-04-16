import React from 'react';

// Small local Highlighter component to mimic the @magicui/highlighter usage
// Props: action='underline'|'highlight', color (CSS color string), children
export default function Highlighter({ action = 'highlight', color = '#FFEB3B', children }) {
  const commonStyle = {
    display: 'inline-block',
  };

  if (action === 'underline') {
    return (
      <span
        style={{
          ...commonStyle,
          textDecoration: 'underline',
          textDecorationColor: color,
          textDecorationThickness: '3px',
          textUnderlineOffset: '4px',
        }}
      >
        {children}
      </span>
    );
  }

  // default: highlight
  return (
    <span
      style={{
        ...commonStyle,
        backgroundColor: color,
        color: '#000',
        padding: '0.08em 0.18em',
        borderRadius: '4px',
      }}
    >
      {children}
    </span>
  );
}
