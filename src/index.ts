import 'dotenv/config';
import { logger, type IAgentRuntime, type Project, type ProjectAgent } from '@elizaos/core';
import starterPlugin from './plugin.ts';
import { browserPlugin } from '@elizaos/plugin-browser';
// @ts-ignore - no type definitions available
import { mcpPlugin } from '@elizaos/plugin-mcp';
import { character as researcherCharacter } from './researcher.ts';
import { forecasterCharacter } from './forecaster.ts';

const initResearcher = ({ runtime }: { runtime: IAgentRuntime }) => {
  logger.info('Initializing Researcher character');
  logger.info('Name: ', researcherCharacter.name);
};

const initForecaster = ({ runtime }: { runtime: IAgentRuntime }) => {
  logger.info('Initializing Forecaster character');
  logger.info('Name: ', forecasterCharacter.name);
};

export const researcherAgent: ProjectAgent = {
  character: researcherCharacter,
  init: async (runtime: IAgentRuntime) => await initResearcher({ runtime }),
  plugins: [starterPlugin, browserPlugin, mcpPlugin],
};

export const forecasterAgent: ProjectAgent = {
  character: forecasterCharacter,
  init: async (runtime: IAgentRuntime) => await initForecaster({ runtime }),
  plugins: [starterPlugin, browserPlugin, mcpPlugin],
};

const project: Project = {
  agents: [researcherAgent, forecasterAgent],
};

// Export test suites for the test runner
export { testSuites } from './__tests__/e2e';

// Exporting researcher character for backward compatibility in tests
export { researcherCharacter as character };

export default project;
