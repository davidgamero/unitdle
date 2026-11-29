import { spawn } from 'node:child_process';

const uid = process.getuid(), gid = process.getgid();
const child = spawn('docker', [
  'run', '--rm', '--init', '--ipc=host', '--user', `${uid}:${gid}`, '-e', 'HOME=/tmp',
  '-v', `${process.cwd()}:/app:ro`, '--tmpfs', `/app/node_modules/.vite-temp:uid=${uid},gid=${gid}`,
  '-w', '/app', 'mcr.microsoft.com/playwright:v1.65.1-noble',
  'npm', 'run', 'test:e2e', '--', '--output=/tmp/browser-results', ...process.argv.slice(2),
], { stdio: 'inherit' });
child.on('error', error => { console.error(error.message); process.exitCode = 1; });
child.on('exit', code => { process.exitCode = code ?? 1; });
