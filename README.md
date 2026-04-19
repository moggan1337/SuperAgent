# SuperAgent 🤖

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![npm version](https://img.shields.io/badge/npm-v1.0.0-green.svg)](https://www.npmjs.com/)
[![Node.js Version](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)

**The Ultimate Agent Framework** — Combines elite agent patterns from Devin, Claude Code, Cline, Replit, Cursor, and more into a single, powerful TypeScript framework.

SuperAgent provides multiple operational modes for different task types, from careful planning to rapid code generation, with built-in memory and self-correction capabilities.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Features](#features)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Usage Examples](#usage-examples)
- [CLI Commands](#cli-commands)
- [API Reference](#api-reference)
- [Configuration](#configuration)
- [Modes Explained](#modes-explained)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

SuperAgent is an autonomous agent framework designed for software development tasks. It combines the best practices from the most successful AI agent systems:

| Inspiration | Pattern Adopted |
|-------------|-----------------|
| **Devin** | Planning/Standard dual-mode operation |
| **Claude Code** | Concise, batch tool execution |
| **Cline** | Step-by-step with approval checkpoints |
| **Replit** | Iterate with user feedback loops |
| **Claude Design** | Bold, aesthetic-first approach |
| **MiniMax M1** | Thorough, systematic reasoning |

### Why SuperAgent?

- **🚀 Multi-Mode**: Choose the right approach for every task
- **🧠 Persistent Memory**: Remember context across sessions
- **🔄 Self-Correction**: Automatic error detection and fixing
- **⚡ TypeScript First**: Full type safety and excellent IDE support
- **🎯 Composable**: Easy to extend and customize

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              SUPERAGENT ARCHITECTURE                         │
└─────────────────────────────────────────────────────────────────────────────┘

                              ┌───────────────────┐
                              │      CLI Layer    │
                              │  (Commander.js)  │
                              └─────────┬─────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           SUPERAGENT CORE                                    │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                        Agent Controller                              │   │
│  │  • Task Management    • Mode Switching    • Configuration           │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                    │                                         │
│        ┌───────────────────────────┼───────────────────────────┐            │
│        │                           │                           │            │
│        ▼                           ▼                           ▼            │
│  ┌───────────┐              ┌───────────────┐            ┌───────────┐     │
│  │  PLANNER  │              │   EXECUTOR    │            │  MEMORY   │     │
│  │           │              │               │            │           │     │
│  │ • Analyze │              │ • Think       │            │ • Remember│     │
│  │ • Decompose│             │ • Act         │            │ • Recall  │     │
│  │ • Plan    │              │ • Verify      │            │ • Context │     │
│  └───────────┘              └───────────────┘            └───────────┘     │
│                                                                          │   │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                        MODE HANDLERS                                 │   │
│  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐    │   │
│  │  │  PLANNING   │ │  STANDARD   │ │   DESIGN    │ │   BUILD    │    │   │
│  │  │             │ │             │ │             │ │             │    │   │
│  │  │ • Analyze   │ │ • Execute   │ │ • Creative  │ │ • Generate │    │   │
│  │  │ • Strategy  │ │ • Correct   │ │ • UI/UX     │ │ • Implement│    │   │
│  │  │ • Approve   │ │ • Report    │ │ • Iterate   │ │ • Verify   │    │   │
│  │  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────┘    │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│                           TASK LIFECYCLE                                     │
└─────────────────────────────────────────────────────────────────────────────┘

    ┌─────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────┐
    │ PENDING │───▶│ IN_PROGRESS │───▶│    DONE     │    │ FAILED  │
    └─────────┘    └─────────────┘    └─────────────┘    └─────────┘
                        │                                       │
                        └──────────────▶ ◀──────────────────────┘
                                        (self-correction loop)
```

---

## Features

### 🎯 Core Features

| Feature | Description |
|---------|-------------|
| **Multi-Mode Operation** | Four distinct modes: Planning, Standard, Design, Build |
| **Persistent Memory** | Store and recall information across sessions |
| **Self-Correction** | Automatic error detection and fix attempts |
| **Task Management** | Track task status through lifecycle |
| **TypeScript Native** | Full type safety and IntelliSense support |
| **CLI Interface** | Powerful command-line tool for quick tasks |

### 🔧 Agent Modes

| Mode | Best For |
|------|----------|
| `planning` | Complex tasks requiring careful analysis |
| `standard` | General-purpose autonomous execution |
| `design` | UI/UX tasks and creative problem-solving |
| `build` | Code generation and implementation |

### 📦 Dependencies

- **commander**: CLI argument parsing
- **chalk**: Terminal styling
- **ora**: Loading spinners

---

## Installation

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Install via npm

```bash
npm install superagent
```

### Install globally

```bash
npm install -g superagent
```

### Install from source

```bash
git clone https://github.com/your-org/superagent.git
cd superagent
npm install
npm run build
```

### Development setup

```bash
# Clone the repository
git clone https://github.com/your-org/superagent.git
cd superagent

# Install dependencies
npm install

# Build TypeScript
npm run build

# Run in development mode
npm run dev

# Run tests
npm test
```

---

## Quick Start

### CLI Usage

```bash
# Think about a task (standard mode)
npx superagent think "Build a REST API for user authentication"

# Think in planning mode
npx superagent think "Design a scalable microservices architecture" --mode planning

# Store information in memory
npx superagent remember "User prefers dark theme by default"

# Show version
npx superagent --version
```

### Programmatic Usage

```typescript
import { SuperAgent, AgentMode } from 'superagent';

// Create an agent
const agent = new SuperAgent({
  name: 'MyAgent',
  model: 'minimax',
  verbose: true
});

// Use the agent
const result = await agent.think('Create a new feature');
console.log(result);
```

---

## Usage Examples

### Example 1: Basic Task Execution

```typescript
import { SuperAgent } from 'superagent';

async function main() {
  // Initialize the agent
  const agent = new SuperAgent({
    name: 'DeveloperBot',
    model: 'claude-3',
    verbose: true
  });

  // Execute a task
  const result = await agent.think('Build a user registration form');
  
  console.log('Result:', result);
}

main().catch(console.error);
```

### Example 2: Planning Mode

```typescript
import { SuperAgent } from 'superagent';

async function planMigration() {
  const agent = new SuperAgent({
    name: 'MigrationPlanner',
    model: 'claude-3',
    verbose: true
  });

  // Switch to planning mode
  agent.setMode('planning');

  // Get a comprehensive plan
  const plan = await agent.think(`
    Migrate our monolith application to microservices.
    We have:
    - 50+ endpoints
    - PostgreSQL database
    - Redis cache
    - 3 team members
  `);

  console.log(plan);
  // Output includes:
  // 1. Requirements analysis
  // 2. Research phase
  // 3. Detailed step-by-step plan
  // 4. Risk assessment
  // 5. Verification strategy
}

planMigration();
```

### Example 3: Design Mode for UI/UX

```typescript
import { SuperAgent } from 'superagent';

async function designComponent() {
  const agent = new SuperAgent({
    name: 'DesignerAgent',
    model: 'claude-3',
    verbose: true
  });

  // Use design mode for creative tasks
  agent.setMode('design');

  const design = await agent.think(`
    Create a dashboard component for an e-commerce admin panel.
    Target users: Store managers
    Primary action: View sales metrics
  `);

  console.log(design);
  // Output includes:
  // 1. User questions
  // 2. Design direction
  // 3. Multiple design options
  // 4. Iteration suggestions
}

designComponent();
```

### Example 4: Build Mode for Code Generation

```typescript
import { SuperAgent } from 'superagent';

async function generateCode() {
  const agent = new SuperAgent({
    name: 'CodeGenerator',
    model: 'claude-3',
    verbose: true
  });

  // Use build mode for code generation
  agent.setMode('build');

  const code = await agent.think(`
    Create a TypeScript utility function that:
    - Validates email addresses
    - Supports custom domain whitelisting
    - Returns detailed error messages
  `);

  console.log(code);
}

generateCode();
```

### Example 5: Using Memory

```typescript
import { SuperAgent } from 'superagent';

async function withMemory() {
  const agent = new SuperAgent({
    name: 'ContextAwareAgent',
    model: 'claude-3',
    verbose: true
  });

  // Store information
  agent.remember('Project uses React 18');
  agent.remember('API base URL: https://api.example.com');
  agent.remember('Team prefers TypeScript strict mode');

  // Later, recall stored information
  const context = agent.recall();
  console.log('Remembered context:', context);
  
  // Use context in tasks
  const task = await agent.think('Create a data fetching hook');
  console.log(task);
}

withMemory();
```

### Example 6: Task Management

```typescript
import { SuperAgent, Task } from 'superagent';

async function manageTasks() {
  const agent = new SuperAgent({
    name: 'TaskManager',
    model: 'claude-3',
    verbose: true
  });

  // Create tasks
  const task1: Task = {
    id: 'task-001',
    description: 'Setup project structure',
    status: 'pending',
    mode: 'build'
  };

  const task2: Task = {
    id: 'task-002', 
    description: 'Design database schema',
    status: 'pending',
    mode: 'planning'
  };

  // The agent manages its internal task list
  // You can extend this for your own task management
  
  console.log('Tasks:', agent.getTasks?.() ?? 'Task list managed internally');
}

manageTasks();
```

---

## CLI Commands

### `superagent think`

Think about a task and generate a response based on the current mode.

```bash
superagent think <prompt> [options]
```

**Options:**

| Option | Short | Description | Default |
|--------|-------|-------------|---------|
| `--mode <mode>` | `-m` | Agent mode (planning, standard, design, build) | standard |
| `--verbose` | `-v` | Enable verbose output | false |

**Examples:**

```bash
# Standard mode (default)
superagent think "Fix the login bug"

# Planning mode
superagent think "Plan our Q2 roadmap" --mode planning

# Design mode
superagent think "Design a new landing page" -m design

# Build mode with verbose output
superagent think "Generate user authentication" -m build --verbose
```

### `superagent remember`

Store information in the agent's memory.

```bash
superagent remember <info>
```

**Examples:**

```bash
# Store a note
superagent remember "Use PostgreSQL for primary database"

# Store configuration
superagent remember "API_KEY=sk-xxx-xxx"

# Store context
superagent remember "Project deadline: March 2024"
```

### `superagent recall`

Retrieve stored memories.

```bash
superagent recall
```

**Example:**

```bash
superagent recall
# Output:
# ┌────────────────────────────────────────┐
# │  Memory                               │
# ├────────────────────────────────────────┤
# │  1. Use PostgreSQL for primary DB      │
# │  2. API_KEY=sk-xxx-xxx                 │
# │  3. Project deadline: March 2024       │
# └────────────────────────────────────────┘
```

### `superagent --version`

Show the version number.

```bash
superagent --version
# Output: 1.0.0
```

### `superagent --help`

Show help information.

```bash
superagent --help
```

---

## API Reference

### Types

#### `AgentMode`

```typescript
type AgentMode = 'planning' | 'standard' | 'design' | 'build';
```

The operational mode of the agent.

#### `Task`

```typescript
interface Task {
  id: string;
  description: string;
  status: 'pending' | 'in_progress' | 'done' | 'failed';
  mode: AgentMode;
}
```

Represents a task in the agent's workflow.

#### `AgentConfig`

```typescript
interface AgentConfig {
  name: string;
  model: string;
  verbose: boolean;
}
```

Configuration for initializing a SuperAgent instance.

### Class: `SuperAgent`

#### Constructor

```typescript
constructor(config: AgentConfig)
```

Creates a new SuperAgent instance.

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `config` | `AgentConfig` | Yes | Agent configuration object |
| `config.name` | `string` | Yes | Name of the agent |
| `config.model` | `string` | Yes | AI model to use |
| `config.verbose` | `boolean` | No | Enable verbose logging (default: false) |

**Example:**

```typescript
const agent = new SuperAgent({
  name: 'MyAgent',
  model: 'minimax',
  verbose: true
});
```

#### Methods

##### `setMode(mode: AgentMode): void`

Sets the agent's operational mode.

```typescript
agent.setMode('planning');
```

##### `think(prompt: string): Promise<string>`

Process a prompt and return a response based on the current mode.

```typescript
const result = await agent.think('Build a REST API');
```

##### `remember(info: string): void`

Store information in the agent's memory.

```typescript
agent.remember('User prefers dark mode');
```

##### `recall(): string[]`

Retrieve all stored memories.

```typescript
const memories = agent.recall();
```

---

## Configuration

### Configuration File

Create a `superagent.config.js` or `superagent.config.ts` file:

```javascript
// superagent.config.js
export default {
  name: 'ProductionAgent',
  model: 'claude-3-opus',
  verbose: true,
  modes: {
    planning: {
      maxSteps: 10,
      autoApprove: false
    },
    build: {
      linter: 'eslint',
      formatter: 'prettier'
    }
  },
  memory: {
    maxItems: 100,
    persistPath: './.superagent-memory.json'
  }
};
```

### Environment Variables

```bash
# .env file
SUPERAGENT_MODEL=claude-3
SUPERAGENT_VERBOSE=true
SUPERAGENT_API_KEY=sk-xxx-xxx
```

### TypeScript Configuration

The project uses strict TypeScript settings:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "strict": true,
    "esModuleInterop": true
  }
}
```

---

## Modes Explained

### Planning Mode

Best for: Complex tasks requiring analysis and approval before execution.

```
┌─────────────────────────────────────────────┐
│            PLANNING MODE                    │
├─────────────────────────────────────────────┤
│                                             │
│  1. Understanding Requirements              │
│     ├─ Break down the task                  │
│     ├─ Identify dependencies                │
│     └─ Assess complexity                    │
│                                             │
│  2. Research Phase                          │
│     ├─ Search codebase                      │
│     ├─ Check existing patterns              │
│     └─ Find relevant examples               │
│                                             │
│  3. Create Plan                             │
│     ├─ Step-by-step approach                │
│     ├─ Risk assessment                      │
│     └─ Verification strategy                │
│                                             │
│  4. Present to User                         │
│     ├─ Wait for approval                    │
│     └─ Adjust based on feedback             │
│                                             │
└─────────────────────────────────────────────┘
```

### Standard Mode

Best for: General-purpose autonomous task execution.

```
┌─────────────────────────────────────────────┐
│            STANDARD MODE                    │
├─────────────────────────────────────────────┤
│                                             │
│  1. Execute concisely                      │
│     └─ Minimal iterations                  │
│                                             │
│  2. Verify result                          │
│     └─ Check output quality                │
│                                             │
│  3. Report done                            │
│     └─ Summarize completion                │
│                                             │
└─────────────────────────────────────────────┘
```

### Design Mode

Best for: UI/UX tasks and creative problem-solving.

```
┌─────────────────────────────────────────────┐
│             DESIGN MODE                     │
├─────────────────────────────────────────────┤
│                                             │
│  1. Questions                               │
│     ├─ Who is the audience?                 │
│     ├─ What's the purpose?                  │
│     └─ Any brand constraints?               │
│                                             │
│  2. Design Direction                        │
│     ├─ Bold aesthetic choice                │
│     ├─ Typography selection                 │
│     └─ Color palette (oklch)               │
│                                             │
│  3. Options (3+ variations)                 │
│     ├─ Option A: Minimal                    │
│     ├─ Option B: Modern                     │
│     └─ Option C: Bold/Unique                │
│                                             │
│  4. Show Early                              │
│     ├─ Get feedback                         │
│     └─ Iterate quickly                      │
│                                             │
└─────────────────────────────────────────────┘
```

### Build Mode

Best for: Code generation and implementation.

```
┌─────────────────────────────────────────────┐
│              BUILD MODE                     │
├─────────────────────────────────────────────┤
│                                             │
│  1. Build Core                              │
│     ├─ Write clean code                     │
│     └─ Follow conventions                   │
│                                             │
│  2. Show Progress                           │
│     ├─ Present to user                      │
│     └─ Get feedback                         │
│                                             │
│  3. Fix/Iterate                             │
│     └─ Refine based on input               │
│                                             │
│  4. Verify                                   │
│     ├─ Run tests                            │
│     ├─ Check lint                           │
│     └─ Ensure it works                      │
│                                             │
└─────────────────────────────────────────────┘
```

---

## Contributing

We welcome contributions! Please follow these guidelines:

### Getting Started

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/your-username/superagent.git
   cd superagent
   ```
3. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
4. **Install dependencies**
   ```bash
   npm install
   ```
5. **Make your changes**
6. **Run tests**
   ```bash
   npm test
   ```
7. **Commit your changes**
   ```bash
   git commit -m "Add: your feature description"
   ```
8. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```
9. **Open a Pull Request**

### Code Style

- Use TypeScript with strict mode
- Follow the existing code formatting
- Write meaningful commit messages
- Add tests for new features

### Commit Message Format

```
<type>(<scope>): <description>

Types: feat, fix, docs, style, refactor, test, chore
```

**Examples:**

```
feat(memory): add persistent storage support
fix(planning): correct task decomposition logic
docs(api): add comprehensive API documentation
```

### Reporting Issues

Please report issues with:

- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Node.js and npm versions
- Code samples if applicable

### Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others in the community

---

## License

MIT License

Copyright (c) 2024 SuperAgent Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## Links

- [Documentation](https://github.com/your-org/superagent/wiki)
- [NPM Package](https://www.npmjs.com/package/superagent)
- [Issue Tracker](https://github.com/your-org/superagent/issues)
- [Discussions](https://github.com/your-org/superagent/discussions)

---

<p align="center">
  Made with ❤️ by the SuperAgent team
</p>
