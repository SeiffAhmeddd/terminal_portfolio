export const helpCommand = (): string => {
  return `
╔════════════════════════════════════════════════════════════╗
║                    AVAILABLE COMMANDS                      ║
╚════════════════════════════════════════════════════════════╝

  <span class="text-terminal-yellow">help</span>        Display this help message
  <span class="text-terminal-yellow">about</span>       Learn more about me
  <span class="text-terminal-yellow">skills</span>      View my technical skills
  <span class="text-terminal-yellow">projects</span>    Browse my projects
  <span class="text-terminal-yellow">experience</span>  View my work experience
  <span class="text-terminal-yellow">contact</span>     Get my contact information
  <span class="text-terminal-yellow">clear</span>       Clear the terminal screen

<span class="text-terminal-blue">TIP:</span> Press <span class="text-terminal-green">TAB</span> for autocomplete
<span class="text-terminal-blue">TIP:</span> Use <span class="text-terminal-green">↑/↓</span> arrows to navigate command history
`;
};
