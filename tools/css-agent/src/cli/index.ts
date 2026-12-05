import { executeCssAgentCli } from './css-agent-cli';

const jsonOutput: string = await executeCssAgentCli(process.argv.slice(2));

process.stdout.write(`${jsonOutput}\n`);
