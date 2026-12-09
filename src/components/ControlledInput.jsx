import { useState } from 'react';

function ControlledInput() {
  const [value, setValue] = useState('');

  function handleChange(e) {
    setValue(e.target.value);
  }

  function handleReset() {
    setValue('');
  }

  return (
    <div className="demo-box">
      <h2>Controlled Input</h2>
      <p>React state drives the input value. Every keystroke updates state and the UI stays in sync.</p>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Type something..."
      />
      <p>Current value: <strong>{value || '—'}</strong></p>
      <button type="button" onClick={handleReset}>Reset</button>
    </div>
  );
}

export default ControlledInput;
