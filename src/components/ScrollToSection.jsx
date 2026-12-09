import { useRef } from 'react';

function ScrollToSection() {
  const introRef = useRef(null);
  const topicsRef = useRef(null);
  const contactRef = useRef(null);

  function scrollTo(ref) {
    ref.current.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="demo-box">
      <h2>Scroll to Section</h2>
      <p>Each button scrolls to its section using a ref and scrollIntoView.</p>

      <div className="scroll-nav">
        <button type="button" onClick={() => scrollTo(introRef)}>Go to Intro</button>
        <button type="button" onClick={() => scrollTo(topicsRef)}>Go to Topics</button>
        <button type="button" onClick={() => scrollTo(contactRef)}>Go to Contact</button>
      </div>

      <div ref={introRef} className="scroll-section">
        <h3>Intro</h3>
        <p>This is the intro section. Refs let you scroll directly to any DOM node without touching the scroll position manually.</p>
      </div>

      <div ref={topicsRef} className="scroll-section">
        <h3>Topics</h3>
        <p>This is the topics section. scrollIntoView with smooth behavior gives a native-feeling scroll animation.</p>
      </div>

      <div ref={contactRef} className="scroll-section">
        <h3>Contact</h3>
        <p>This is the contact section. The ref is attached to the section div, not to a button or input.</p>
      </div>
    </div>
  );
}

export default ScrollToSection;
