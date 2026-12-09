import { useEffect, useRef, useState } from 'react';

function DimensionTracker() {
  const boxRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [text, setText] = useState('Resize the box by dragging its corner.');

  useEffect(() => {
    function measure() {
      const rect = boxRef.current.getBoundingClientRect();
      setDimensions({ width: Math.round(rect.width), height: Math.round(rect.height) });
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(boxRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="demo-box">
      <h2>DOM Dimension Tracker</h2>
      <p>A ResizeObserver reads the element size via getBoundingClientRect whenever the box changes.</p>
      <div
        ref={boxRef}
        className="resizable-box"
        style={{ resize: 'both', overflow: 'auto', minWidth: 150, minHeight: 80, padding: '12px', border: '2px dashed #555' }}
      >
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ width: '100%', boxSizing: 'border-box', resize: 'none', border: 'none', background: 'transparent' }}
        />
      </div>
      <p>Width: <strong>{dimensions.width}px</strong> — Height: <strong>{dimensions.height}px</strong></p>
    </div>
  );
}

export default DimensionTracker;
