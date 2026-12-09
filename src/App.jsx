import { useState } from 'react';
import ControlledInput from './components/ControlledInput';
import UncontrolledInput from './components/UncontrolledInput';
import MultiFieldForm from './components/MultiFieldForm';
import SearchInput from './components/SearchInput';
import ScrollToSection from './components/ScrollToSection';
import DimensionTracker from './components/DimensionTracker';
import VideoControl from './components/VideoControl';
import MutableRef from './components/MutableRef';
import ForwardRefDemo from './components/ForwardRefDemo';

const sections = [
  { id: 'controlled', label: 'Controlled Input', component: <ControlledInput /> },
  { id: 'uncontrolled', label: 'Uncontrolled Input', component: <UncontrolledInput /> },
  { id: 'multiform', label: 'Multi-Field Form', component: <MultiFieldForm /> },
  { id: 'search', label: 'Search Focus', component: <SearchInput /> },
  { id: 'scroll', label: 'Scroll to Section', component: <ScrollToSection /> },
  { id: 'dimensions', label: 'DOM Dimensions', component: <DimensionTracker /> },
  { id: 'video', label: 'Video Control', component: <VideoControl /> },
  { id: 'mutable', label: 'Mutable Ref', component: <MutableRef /> },
  { id: 'forwardref', label: 'Forward Ref', component: <ForwardRefDemo /> },
];

function App() {
  const [active, setActive] = useState('controlled');

  const current = sections.find((s) => s.id === active);

  return (
    <div className="app">
      <header className="app-header">
        <h1>FE16 — React Refs</h1>
      </header>
      <div className="app-layout">
        <nav className="app-nav">
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              className={s.id === active ? 'nav-btn active' : 'nav-btn'}
              onClick={() => setActive(s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>
        <main className="app-main">
          {current.component}
        </main>
      </div>
    </div>
  );
}

export default App;
