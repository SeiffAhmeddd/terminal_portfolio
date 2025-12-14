import { portfolioData } from '../data/portfolio';

export const experienceCommand = (): string => {
  const experienceList = portfolioData.experience.map((exp, index) => `
<span class="text-terminal-yellow">[${index + 1}] ${exp.company}</span>
    <span class="text-terminal-green">Role:</span> ${exp.role}
    <span class="text-terminal-blue">Period:</span> ${exp.period}
    ${exp.link ? `\n    <span class="text-terminal-blue">Link:</span> <a href="${exp.link}" target="_blank" rel="noopener noreferrer" class="text-terminal-blue hover:underline cursor-pointer">Certificate/Post</a>` : ''}
    
    ${exp.description}
`).join('\n');

  return `
╔════════════════════════════════════════════════════════════╗
║                     WORK EXPERIENCE                        ║
╚════════════════════════════════════════════════════════════╝

${experienceList}

<span class="text-terminal-greenDim">Building experience, one project at a time! 💼</span>
`;
};
