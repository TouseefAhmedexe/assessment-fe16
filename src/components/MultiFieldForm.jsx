import { useRef, useState } from 'react';

function MultiFieldForm() {
  const [fields, setFields] = useState({ name: '', email: '', phone: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  const refs = { name: nameRef, email: emailRef, phone: phoneRef };

  function validate() {
    const newErrors = {};
    if (!fields.name.trim()) newErrors.name = 'Name is required';
    if (!fields.email.trim()) newErrors.email = 'Email is required';
    else if (!fields.email.includes('@')) newErrors.email = 'Enter a valid email';
    if (!fields.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^\d{7,}$/.test(fields.phone)) newErrors.phone = 'Enter a valid phone number';
    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      const firstInvalidField = ['name', 'email', 'phone'].find((f) => newErrors[f]);
      refs[firstInvalidField].current.focus();
      return;
    }
    setSubmitted(true);
  }

  function handleReset() {
    setFields({ name: '', email: '', phone: '' });
    setErrors({});
    setSubmitted(false);
    nameRef.current.focus();
  }

  if (submitted) {
    return (
      <div className="demo-box">
        <h2>Multi-Field Form</h2>
        <p>Form submitted successfully.</p>
        <p>Name: <strong>{fields.name}</strong></p>
        <p>Email: <strong>{fields.email}</strong></p>
        <p>Phone: <strong>{fields.phone}</strong></p>
        <button type="button" onClick={handleReset}>Reset</button>
      </div>
    );
  }

  return (
    <div className="demo-box">
      <h2>Multi-Field Form</h2>
      <p>Submit with empty or invalid fields — the first invalid field receives focus automatically.</p>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            name="name"
            ref={nameRef}
            value={fields.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
        <div className="field-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            ref={emailRef}
            value={fields.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>
        <div className="field-group">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            name="phone"
            ref={phoneRef}
            value={fields.phone}
            onChange={handleChange}
          />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default MultiFieldForm;
