import { useEffect, useRef, useState } from 'react';

const items = ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Node.js', 'Vite', 'Git'];

function SearchInput() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const results = items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="demo-box">
      <h2>Search Input</h2>
      <p>The input is focused automatically when this section mounts.</p>
      <input
        type="text"
        ref={inputRef}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search topics..."
      />
      <ul>
        {results.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {results.length === 0 && <p>No results for "{query}"</p>}
    </div>
  );
}

export default SearchInput;
