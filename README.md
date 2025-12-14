# 🖥️ Terminal Portfolio - Seif Ahmed

A unique, interactive portfolio website with a **terminal/hacker/CLI theme** built with React, TypeScript, and TailwindCSS.

![Terminal Portfolio](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-blue) ![Vite](https://img.shields.io/badge/Vite-7-purple)

## ✨ Features

- 🎨 **Authentic Terminal UI** with traffic light buttons and dark theme
- 💚 **Neon Green Aesthetic** (#00ff88) with monospace fonts
- ⌨️ **Interactive Command System** - Type commands to navigate
- 🔄 **TAB Autocomplete** - Smart command completion
- 📜 **Command History** - Navigate with ↑/↓ arrows
- ✍️ **Typing Animations** - Smooth cursor blinking effects
- 📱 **Fully Responsive** - Works on desktop, tablet, and mobile
- 🚀 **Fast Performance** - Built with Vite for optimal speed

## 🎯 Available Commands

```bash
help        # Display all available commands
about       # Learn more about me
skills      # View my technical skills
projects    # Browse my projects
experience  # View my work experience
contact     # Get my contact information
clear       # Clear the terminal screen
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Clone or navigate to the project directory
cd "portfolio 3"

# Install dependencies
npm install

# Start development server
npm run dev
```

The portfolio will be available at `http://localhost:5173`

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build
npm run preview
```

## 🎨 Customization

### Update Personal Information

Edit `src/data/portfolio.ts` to customize:

```typescript
export const portfolioData: PortfolioData = {
  name: 'Your Name',
  title: 'Your Title',
  interests: ['Interest 1', 'Interest 2'],
  // ... more fields
};
```

### Modify Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  terminal: {
    green: '#00ff88',    // Main text color
    yellow: '#ffcc00',   // Highlights
    blue: '#00ccff',     // Secondary info
    red: '#ff0055',      // Errors
  },
}
```

### Add New Commands

1. Create a new file in `src/commands/yourcommand.ts`
2. Add the command to `src/utils/commandHandler.ts`
3. Update the `availableCommands` array

## 📁 Project Structure

```
portfolio 3/
├── src/
│   ├── components/          # React components
│   │   ├── Terminal.tsx
│   │   └── TerminalOutput.tsx
│   ├── commands/            # Command implementations
│   │   ├── help.ts
│   │   ├── about.ts
│   │   ├── skills.ts
│   │   ├── projects.ts
│   │   ├── experience.ts
│   │   └── contact.ts
│   ├── hooks/               # Custom React hooks
│   │   ├── useTypingEffect.ts
│   │   └── useCommandHistory.ts
│   ├── utils/               # Utility functions
│   │   ├── commandHandler.ts
│   │   └── autocomplete.ts
│   ├── data/                # Portfolio data
│   │   └── portfolio.ts
│   ├── types/               # TypeScript types
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── package.json
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite 7** - Build tool and dev server
- **TailwindCSS 4** - Utility-first CSS
- **JetBrains Mono** - Monospace font

## 🎯 Key Features Explained

### Command System
The portfolio uses a modular command system where each command is a separate module. This makes it easy to add, remove, or modify commands without affecting others.

### Autocomplete
Press `TAB` while typing a command to autocomplete it. The system matches your input against available commands and completes it if there's a unique match.

### Command History
Use the `↑` and `↓` arrow keys to navigate through previously entered commands, just like a real terminal.

### Responsive Design
The terminal adapts to different screen sizes while maintaining its aesthetic. On mobile devices, the font size and spacing adjust for optimal readability.

## 📝 Usage Tips

1. **Start with `help`** - See all available commands
2. **Use TAB** - Autocomplete commands quickly
3. **Navigate history** - Use ↑/↓ arrows to reuse commands
4. **Clear screen** - Type `clear` to start fresh
5. **Explore all commands** - Each command reveals different information

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

```bash
# Build the project
npm run build

# Deploy the dist folder to Netlify
```

### Deploy to GitHub Pages

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
# "deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Seif Ahmed**
- Software Engineering Student
- Full Stack .NET Developer

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📞 Contact

- Email: seif.ahmed@example.com
- GitHub: [github.com/seif-ahmed](https://github.com/seif-ahmed)
- LinkedIn: [linkedin.com/in/seif-ahmed](https://linkedin.com/in/seif-ahmed)

---

Made with 💚 and ⌨️ by Seif Ahmed
