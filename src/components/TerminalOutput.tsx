import React from 'react';
import type { CommandOutput } from '../types';

interface TerminalOutputProps {
  output: CommandOutput;
}

const TerminalOutput: React.FC<TerminalOutputProps> = ({ output }) => {
  return (
    <div className="mb-4">
      {/* Command line */}
      {output.command && (
        <div className="flex items-center mb-2">
          <span className="text-terminal-green mr-2">$</span>
          <span className="text-terminal-yellow">{output.command}</span>
        </div>
      )}

      {/* Output */}
      {output.output && (
        <div
          className="text-terminal-green whitespace-pre-wrap ml-4 text-base"
          dangerouslySetInnerHTML={{ __html: output.output }}
        />
      )}
    </div>
  );
};

export default TerminalOutput;
