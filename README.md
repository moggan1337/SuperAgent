# SuperAgent 🤖

**The Ultimate Agent** - Combines patterns from Devin, Claude Code, Cline, Replit, and more.

## Features

- **🧠 Planning Mode** - Break down complex tasks into steps
- **⚡ Standard Mode** - Execute tasks with full autonomy
- **🎨 Design Mode** - Creative problem solving
- **🏗️ Build Mode** - Code generation and implementation
- **💾 Memory** - Persistent context across sessions
- **🔄 Self-Correction** - Automatic error detection and fixing

## Installation

```bash
npm install superagent
```

## Usage

```typescript
import { SuperAgent } from 'superagent';

const agent = new SuperAgent({
  model: 'minimax',
  mode: 'planning'
});

await agent.initialize();
const result = await agent.run('Build a REST API for a todo app');
console.log(result);
```

## CLI

```bash
npx superagent "Build a React component"
```

## Architecture

```
┌─────────────────────────────────────┐
│           SuperAgent                │
├─────────────────────────────────────┤
│  Planner  │  Executor  │  Memory    │
│  Designer │  Builder   │  Monitor   │
└─────────────────────────────────────┘
```

## Modes

| Mode | Description |
|------|-------------|
| `planning` | Analyze and plan without execution |
| `standard` | Full execution with self-correction |
| `design` | Creative solutions and patterns |
| `build` | Code generation focused |

## License

MIT
