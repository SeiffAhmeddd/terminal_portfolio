import React, { useState, useRef, useEffect } from 'react';
import type { CommandOutput } from '../types';
import { handleCommand } from '../utils/commandHandler';
import { useCommandHistory } from '../hooks/useCommandHistory';
import { getAutocomplete } from '../utils/autocomplete';
import TerminalOutput from './TerminalOutput';
import { MatrixRain } from './MatrixRain';
import { Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const Terminal: React.FC = () => {
  const [outputs, setOutputs] = useState<CommandOutput[]>([]);
  const [input, setInput] = useState('');
  const [showWelcome, setShowWelcome] = useState(true);
  const [isMatrixActive, setIsMatrixActive] = useState(false);
  const outputEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { addToHistory, navigateHistory, resetIndex } = useCommandHistory();

  useEffect(() => {
    // Auto-scroll to bottom when new output is added
    outputEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [outputs]);

  useEffect(() => {
    // Focus input on mount
    inputRef.current?.focus();
  }, []);

  const executeCommand = (command: string) => {
    const output = handleCommand(command);

    if (output === 'CLEAR_TERMINAL') {
      setOutputs([]);
      setShowWelcome(true);
      return;
    }

    if (output === 'START_MATRIX') {
      setIsMatrixActive(true);
      return;
    }

    const newOutput: CommandOutput = {
      id: Date.now().toString(),
      command,
      output,
      timestamp: new Date(),
    };

    setOutputs(prev => [...prev, newOutput]);
    setShowWelcome(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      addToHistory(input);
      executeCommand(input);
      setInput('');
      resetIndex();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const historyCommand = navigateHistory('up');
      if (historyCommand !== null) {
        setInput(historyCommand);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const historyCommand = navigateHistory('down');
      if (historyCommand !== null) {
        setInput(historyCommand);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const autocomplete = getAutocomplete(input);
      if (autocomplete) {
        setInput(autocomplete);
      }
    }
  };

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-terminal-bg">
      <div className="w-full max-w-5xl">
        {/* Terminal Window */}
        <div className="bg-terminal-bgLight rounded-lg shadow-2xl overflow-hidden border border-terminal-gray">
          {/* Terminal Header */}
          <div className="bg-terminal-gray px-4 py-3 flex items-center justify-between border-b border-terminal-green/20">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-terminal-red"></div>
              <div className="w-3 h-3 rounded-full bg-terminal-yellow"></div>
              <div className="w-3 h-3 rounded-full bg-terminal-green"></div>
            </div>
            <div className="text-terminal-green text-sm font-mono">
              seif@portfolio:~$
            </div>
            <div className="w-16"></div>
          </div>

          {/* Terminal Body */}
          <div
            onClick={handleTerminalClick}
            className="bg-terminal-bg !p-12 h-[600px] overflow-y-auto cursor-text font-mono text-base"
          >
            {/* Welcome Message */}
            {showWelcome && (
              <div className="mb-8 ml-2">
                <pre className="text-terminal-green text-xs sm:text-sm md:text-base whitespace-pre">
{`
 ███████╗███████╗██╗███████╗     █████╗ ██╗  ██╗███╗   ███╗███████╗██████╗ 
 ██╔════╝██╔════╝██║██╔════╝    ██╔══██╗██║  ██║████╗ ████║██╔════╝██╔══██╗
 ███████╗█████╗  ██║█████╗      ███████║███████║██╔████╔██║█████╗  ██║  ██║
 ╚════██║██╔══╝  ██║██╔══╝      ██╔══██║██╔══██║██║╚██╔╝██║██╔══╝  ██║  ██║
 ███████║███████╗██║██║         ██║  ██║██║  ██║██║ ╚═╝ ██║███████╗██████╔╝
 ╚══════╝╚══════╝╚═╝╚═╝         ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝╚═════╝ 
`}
                </pre>
                <div className="mt-6 text-terminal-green text-base">
                  <p>Welcome to my interactive portfolio terminal!</p>
                  <p className="mt-3">
                    Type <span className="text-terminal-yellow">'help'</span> to see available commands.
                  </p>
                  <p className="text-terminal-greenDim text-sm mt-3">
                    Tip: Use TAB for autocomplete and ↑/↓ for command history
                  </p>
                </div>
              </div>
            )}

            {/* Command Outputs */}
            {outputs.map(output => (
              <TerminalOutput key={output.id} output={output} />
            ))}

            {/* Scroll anchor */}
            <div ref={outputEndRef} />
          </div>

          {/* Command Input */}
          <div className="bg-terminal-bgLight !p-12 border-t border-terminal-green/20">
            <form onSubmit={handleSubmit} className="flex items-center">
              <span className="text-terminal-green mr-2 text-lg">$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-terminal-green outline-none font-mono text-lg caret-terminal-green placeholder-terminal-greenDim"
                placeholder="Type a command..."
                autoComplete="off"
                spellCheck="false"
              />
              <span className="text-terminal-green animate-blink ml-1 text-lg">▊</span>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-4 text-terminal-greenDim text-sm flex items-center justify-center space-x-4">
          <p>© 2026 Seif Ahmed | Portfolio</p>
          <div className="flex items-center space-x-3">
            <a 
              href={`https://${portfolioData.contact.github}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-terminal-green transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a 
              href={`https://${portfolioData.contact.linkedin}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-terminal-green transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a 
              href={`https://${portfolioData.contact.linktree}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-terminal-green transition-colors"
              aria-label="Linktree"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <path d="M13.511 5.858l-1.511-1.511-1.511 1.511-2.189-2.189-1.511 1.511 3.7 3.701h-5.289v2.131h5.289l-3.7 3.7 1.511 1.511 2.189-2.189 2.189 2.189 1.511-1.511-3.7-3.7h5.289v-2.131h-5.289l3.7-3.701-2.189-2.189zm-1.511 16.142h-2.131v-5.289h2.131v5.289z"/>
              </svg>
            </a>
          </div>
        </div>
        
        {isMatrixActive && <MatrixRain onExit={() => setIsMatrixActive(false)} />}
      </div>
    </div>
  );
};

export default Terminal;
