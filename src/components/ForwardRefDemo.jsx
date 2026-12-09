import { useRef } from 'react';
import LabeledInput from './LabeledInput';

function ForwardRefDemo() {
  const firstRef = useRef(null);
  const secondRef = useRef(null);

  function focusFirst() {
    firstRef.current.focus();
  }

  function focusSecond() {
    secondRef.current.focus();
  }

  return (
    <div className="demo-box">
      <h2>Forwarded Ref Input</h2>
      <p>LabeledInput wraps a plain input and forwards the ref so the parent can call focus() directly on the underlying DOM node.</p>
      <LabeledInput
        id="first-name"
        label="First Name"
        ref={firstRef}
        type="text"
        placeholder="First name"
      />
      <LabeledInput
        id="last-name"
        label="Last Name"
        ref={secondRef}
        type="text"
        placeholder="Last name"
      />
      <button type="button" onClick={focusFirst}>Focus First Name</button>
      <button type="button" onClick={focusSecond}>Focus Last Name</button>
    </div>
  );
}

export default ForwardRefDemo;
