import { useRef, useState } from 'react';

function MutableRef() {
  const renderCount = useRef(0);
  const intervalRef = useRef(null);
  const [stateCount, setStateCount] = useState(0);

  renderCount.current += 1;

  function startInterval() {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      setStateCount((prev) => prev + 1);
    }, 1000);
  }

  function stopInterval() {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  }

  return (
    <div className="demo-box">
      <h2>Mutable Value with useRef</h2>
      <p>
        renderCount is stored in a ref — incrementing it does not trigger a re-render.
        The interval ID is also stored in a ref so it can be cleared without causing a re-render.
      </p>
      <p>Component has rendered <strong>{renderCount.current}</strong> times.</p>
      <p>State counter (triggers re-render on each tick): <strong>{stateCount}</strong></p>
      <div>
        <button type="button" onClick={startInterval}>Start</button>
        <button type="button" onClick={stopInterval}>Stop</button>
      </div>
    </div>
  );
}

export default MutableRef;
