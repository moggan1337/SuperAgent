# 🤖 SuperAgent

> **The Ultimate Agent** — Combines patterns from Devin, Claude Code, Cline, Cursor, Replit, Claude Design, and MiniMax M1.

[![npm](https://img.shields.io/badge/npm-v1.0.0-blue.svg)]()
[![License](https://img.shields.io/badge/license-MIT-green.svg)]()

## 🎯 What is SuperAgent?

SuperAgent combines the **best patterns** from elite AI agents into one unified system:

| Agent | Pattern | What We Take |
|-------|---------|--------------|
| **Devin** | Planning/Standard modes | Think before coding |
| **Claude Code** | Concise, batch tools | Efficient execution |
| **Cline** | Step-by-step approval | Methodical work |
| **Replit** | Iterate with feedback | Build, show, fix |
| **Claude Design** | Bold aesthetics | No AI slop |
| **MiniMax M1** | Thorough reasoning | Deep analysis |

## 🔄 Operating Modes

### 📋 Planning Mode
For complex tasks - research first, plan, then execute.

```
1. Understand requirements
2. Research codebase
3. Create plan
4. Present to user
5. Wait for approval
```

### ⚡ Standard Mode
Concise execution - just do it right.

```
1. Execute
2. Verify
3. Report done
```

### 🔨 Build Mode
Iterative development with user feedback.

```
1. Build core
2. Show progress
3. Get feedback
4. Fix/iterate
5. Verify
```

### 🎨 Design Mode
Bold, unique UI/UX without AI slop.

```
1. Ask questions
2. Find context
3. Create 3+ options
4. Show early
5. Refine
```

## 🚀 Quick Start

```bash
# Install
npm install -g superagent

# Think about a task
superagent think "build a dashboard" --mode planning

# Remember something
superagent remember "User prefers dark mode"
```

## 📦 API Usage

```typescript
import { SuperAgent, AgentMode } from 'superagent';

const agent = new SuperAgent({ 
  name: 'MyAgent', 
  model: 'minimax',
  verbose: true 
});

// Set mode
agent.setMode('planning');

// Think
const result = await agent.think("build a REST API");

// Remember
agent.remember("Use TypeScript for this project");

// Recall memory
const memory = agent.recall();
```

## 🎨 Design Rules (No AI Slop!)

**NEVER:**
- ❌ Inter, Roboto, Arial, Space Grotesk
- ❌ Purple gradients on white
- ❌ Cookie-cutter layouts

**ALWAYS:**
- ✅ Unique typography
- ✅ Bold colors with CSS variables
- ✅ Unexpected layouts
- ✅ Motion for impact

## 🤝 Contributing

Pull requests welcome!

## 📜 License

MIT
