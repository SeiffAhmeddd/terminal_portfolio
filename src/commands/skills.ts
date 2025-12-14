import { portfolioData } from '../data/portfolio';

export const skillsCommand = (): string => {
  return `
╔════════════════════════════════════════════════════════════╗
║                      TECHNICAL SKILLS                      ║
╚════════════════════════════════════════════════════════════╝

<span class="text-terminal-yellow">💻 Programming Languages</span>
${portfolioData.skills.languages.map(lang => `  <span class="text-terminal-green">▸</span> ${lang}`).join('\n')}

<span class="text-terminal-yellow">🚀 Frameworks & Technologies</span>
${portfolioData.skills.frameworks.map(fw => `  <span class="text-terminal-green">▸</span> ${fw}`).join('\n')}

<span class="text-terminal-yellow">🎓 Areas of Interest</span>
${portfolioData.skills.interests.map(interest => `  <span class="text-terminal-green">▸</span> ${interest}`).join('\n')}

<span class="text-terminal-blue">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>

<span class="text-terminal-greenDim">Always learning, always growing! 🌱</span>
`;
};
