#!/usr/bin/env node
import { main } from '../lib/cli.js';

try {
  process.exitCode = await main(process.argv.slice(2));
} catch (error) {
  process.stderr.write(`opportunity-radar: ${error.message}\n`);
  process.exitCode = 1;
}
