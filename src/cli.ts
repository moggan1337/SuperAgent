#!/usr/bin/env node

import { SuperAgent, AgentMode } from './index.js';
import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';

const program = new Command();

program
  .name('superagent')
  .description('The Ultimate Agent - Combines Devin, Claude, Cline, Replit patterns')
  .version('1.0.0');

program
  .command('think')
  .description('Think about a task')
  .argument('<prompt>', 'The task to think about')
  .option('-m, --mode <mode>', 'Agent mode (planning|standard|design|build)', 'standard')
  .action(async (prompt, options) => {
    const agent = new SuperAgent({ name: 'SuperAgent', model: 'minimax', verbose: true });
    agent.setMode(options.mode as AgentMode);
    
    const spinner = ora('Thinking...').start();
    const result = await agent.think(prompt);
    spinner.succeed();
    
    console.log(chalk.blue(result));
  });

program
  .command('remember')
  .description('Store information in memory')
  .argument('<info>', 'Information to remember')
  .action((info) => {
    const agent = new SuperAgent({ name: 'SuperAgent', model: 'minimax', verbose: true });
    agent.remember(info);
    console.log(chalk.green('✓ Stored in memory'));
  });

program.parse();
