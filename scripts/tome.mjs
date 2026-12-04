import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const mode = args[0];
if (args.length > 1 || (mode && !['--web', '--desktop'].includes(mode))) {
  console.error('Usage: pnpm tome [--web | --desktop]');
  process.exit(2);
}

const desktop = ['darwin', 'win32'].includes(process.platform) ||
  (process.platform === 'linux' && (process.env.DISPLAY || process.env.WAYLAND_DISPLAY));
const cwd = fileURLToPath(new URL('../tome/', import.meta.url));
let child;
let stopping = false;
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => {
  stopping = true;
  child?.kill(signal);
});

function run(script) {
  return new Promise((resolve, reject) => {
    child = spawn(process.execPath, [process.env.npm_execpath, 'run', script], { cwd, stdio: 'inherit' });
    child.once('error', reject);
    child.once('exit', (code, signal) => resolve(signal === 'SIGINT' ? 130 : code ?? 1));
  });
}

let result;
if (mode === '--desktop' || (mode !== '--web' && desktop)) {
  result = await run('desktop');
  if (!mode && !stopping && result !== 0 && result !== 130) {
    console.error('Tome desktop exited with code %d. Starting the web catalog instead.', result);
    result = await run('dev');
  }
} else {
  result = await run('dev');
}
process.exitCode = result;
