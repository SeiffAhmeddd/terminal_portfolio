import { availableCommands } from './commandHandler';

export const getAutocomplete = (input: string): string | null => {
  if (!input) return null;

  const matches = availableCommands.filter(cmd => 
    cmd.startsWith(input.toLowerCase())
  );

  if (matches.length === 1) {
    return matches[0];
  }

  return null;
};

export const getAllMatches = (input: string): string[] => {
  if (!input) return availableCommands;

  return availableCommands.filter(cmd => 
    cmd.startsWith(input.toLowerCase())
  );
};
