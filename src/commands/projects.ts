import { portfolioData } from '../data/portfolio';

export const projectsCommand = (): string => {
  const projectsList = portfolioData.projects.map((project, index) => `
<span class="text-terminal-yellow">[${index + 1}] ${project.name}</span>
    ${project.description}
    
    <span class="text-terminal-blue">Technologies:</span> ${project.technologies.join(', ')}
    ${project.github ? `<span class="text-terminal-green">GitHub:</span> <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="text-terminal-blue hover:underline cursor-pointer">${project.github}</a>` : ''}
    ${project.link ? `<span class="text-terminal-green">Live:</span> <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="text-terminal-blue hover:underline cursor-pointer">${project.link}</a>` : ''}
`).join('\n');

  return `
╔════════════════════════════════════════════════════════════╗
║                        MY PROJECTS                         ║
╚════════════════════════════════════════════════════════════╝

${projectsList}

<span class="text-terminal-greenDim">Check out my GitHub for more projects!</span>
`;
};
