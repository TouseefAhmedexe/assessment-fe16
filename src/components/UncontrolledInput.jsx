import { useRef, useState } from 'react';

function UncontrolledInput() {
  const inputRef = useRef(null);
  const [submitted, setSubmitted] = useState('');

  function handleSubmit() {
    setSubmitted(inputRef.current.value);
  }

  function handleReset() {
    inputRef.current.value = '';
    setSubmitted('');
  }

  return (
    <div className="demo-box">
      <h2>Uncontrolled Input</h2>
      <p>The input manages its own value in the DOM. React reads it only when needed via a ref.</p>
      <input
        type="text"
        ref={inputRef}
        defaultValue=""
        placeholder="Type something..."
      />
      <button type="button" onClick={handleSubmit}>Read Value</button>
      <button type="button" onClick={handleReset}>Reset</button>
      <p>Last read value: <strong>{submitted || '—'}</strong></p>
    </div>
  );
}

export default UncontrolledInput;
