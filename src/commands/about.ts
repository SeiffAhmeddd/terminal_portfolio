import { portfolioData } from '../data/portfolio';

export const aboutCommand = (): string => {
  return `
╔════════════════════════════════════════════════════════════╗
║                        ABOUT ME                            ║
╚════════════════════════════════════════════════════════════╝

<span class="text-terminal-green text-xl font-bold">${portfolioData.name}</span>
<span class="text-terminal-yellow">${portfolioData.title}</span>

Hey there! I'm a passionate software engineering student (also known as <span class="text-terminal-red">Psycho</span>) with a strong 
focus on Machine Learning and Artificial Intelligence. I love building robust, scalable  
applications and exploring cutting-edge technologies.

<span class="text-terminal-blue">Interests:</span>
${portfolioData.interests.map(interest => `  • ${interest}`).join('\n')}

I'm constantly learning and pushing the boundaries of what's possible with 
code. Whether it's developing intelligent systems, securing applications, 
or creating seamless user experiences, I'm always up for a challenge!

<span class="text-terminal-greenDim">Type '<span class="text-terminal-yellow">skills</span>' to see my technical expertise</span>
<span class="text-terminal-greenDim">Type '<span class="text-terminal-yellow">experience</span>' to view my work history</span>
`;
};
