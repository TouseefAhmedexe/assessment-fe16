import { forwardRef } from 'react';

const LabeledInput = forwardRef(function LabeledInput({ label, id, ...props }, ref) {
  return (
    <div className="field-group">
      <label htmlFor={id}>{label}</label>
      <input id={id} ref={ref} {...props} />
    </div>
  );
});

export default LabeledInput;
