import React, { useState, useRef, useEffect } from 'react';

const Terminal = () => {
  const [history, setHistory] = useState([
    { type: 'output', content: "Welcome to Abhijeet's interactive terminal." },
    { type: 'output', content: "Type 'help' to see a list of available commands." }
  ]);
  const [inputVal, setInputVal] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const cmd = inputVal.trim().toLowerCase();
    const newHistory = [...history, { type: 'input', content: inputVal }];

    let output = '';
    switch (cmd) {
      case 'help':
        output = (
          <div className="terminal-table">
            <div><span>whoami</span>  - Display name</div>
            <div><span>about</span>   - Brief introduction</div>
            <div><span>skills</span>  - List technical skills</div>
            <div><span>projects</span>- View selected works</div>
            <div><span>clear</span>   - Clear terminal output</div>
            <div><span>repo</span>    - View source code</div>
          </div>
        );
        break;
      case 'whoami':
        output = 'Abhijeet Chattopadhyay - Full Stack Developer';
        break;
      case 'about':
        output = 'I build fast, scalable web apps with clean backend logic and beautiful user experiences. I love C++ and the MERN stack.';
        break;
      case 'skills':
        output = 'React, Node.js, Express, MongoDB, PostgreSQL, TailwindCSS, C++, Java, Git.';
        break;
      case 'projects':
        output = <a href="#projects" className="terminal-link">Click here to navigate to Projects</a>;
        break;
      case 'clear':
        setHistory([]);
        setInputVal('');
        return;
      case 'repo':
        output = <a href="https://github.com/abhijeet/portfolio" target="_blank" rel="noreferrer" className="terminal-link">Open GitHub Repository</a>;
        break;
      default:
        output = `Command not found: ${cmd}. Type 'help' for available commands.`;
    }

    newHistory.push({ type: 'output', content: output });
    setHistory(newHistory);
    setInputVal('');
  };

  return (
      <section id="terminal" className="terminal-ref-section">
        <h2 className="terminal-ref-title">Terminal</h2>
        <div className="terminal-window-ref">
          <div className="terminal-header-ref">
            <div className="mac-dots">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <p>abhijeet@portfolio: ~</p>
          </div>
          <div className="terminal-body-ref font-mono" onClick={() => document.getElementById('terminal-input').focus()}>
            {history.map((line, idx) => (
              <div key={idx} className="terminal-line">
                {line.type === 'input' && <span className="prompt-ref">abhijeet@portfolio:~$&nbsp;</span>}
                <span className={line.type === 'input' ? 'terminal-input-text' : 'terminal-output-text'}>
                  {line.content}
                </span>
              </div>
            ))}
            <form onSubmit={handleCommand} className="terminal-input-form">
              <span className="prompt-ref">abhijeet@portfolio:~$&nbsp;</span>
              <input 
                id="terminal-input"
                type="text" 
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                autoComplete="off"
                spellCheck="false"
                className="terminal-input-field"
              />
            </form>
            <div ref={endRef} />
          </div>
        </div>
      </section>
  );
};

export default Terminal;
