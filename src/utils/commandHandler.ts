import { helpCommand } from '../commands/help';
import { aboutCommand } from '../commands/about';
import { skillsCommand } from '../commands/skills';
import { projectsCommand } from '../commands/projects';
import { experienceCommand } from '../commands/experience';
import { contactCommand } from '../commands/contact';

export const availableCommands = [
  'help',
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
  'clear',
];

export const handleCommand = (command: string): string => {
  const cmd = command.trim().toLowerCase();

  switch (cmd) {
    case 'help':
      return helpCommand();
    case 'about':
      return aboutCommand();
    case 'skills':
      return skillsCommand();
    case 'projects':
      return projectsCommand();
    case 'experience':
      return experienceCommand();
    case 'contact':
      return contactCommand();
    case 'psycho':
      return 'START_MATRIX';
    case 'clear':
      return 'CLEAR_TERMINAL';
    case '':
      return '';
    default:
      return `<span class="text-terminal-red">Command not found: ${command}</span>

Type '<span class="text-terminal-yellow">help</span>' to see available commands.`;
  }
};
