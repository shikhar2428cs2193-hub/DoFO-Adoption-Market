const { spawn, execSync } = require('child_process');
const path = require('path');

// Auto-free ports if already in use from previous run
function freePort(port) {
  try {
    if (process.platform === 'win32') {
      const output = execSync(`netstat -ano | findstr :${port}`, { stdio: ['pipe', 'pipe', 'ignore'] }).toString();
      const lines = output.trim().split('\n');
      const pids = new Set();
      for (const line of lines) {
        const parts = line.trim().split(/\s+/);
        if (parts.length >= 5 && parts[1].endsWith(`:${port}`)) {
          const pid = parts[parts.length - 1];
          if (pid && pid !== '0' && pid !== `${process.pid}`) {
            pids.add(pid);
          }
        }
      }
      for (const pid of pids) {
        try {
          execSync(`taskkill /F /PID ${pid}`, { stdio: 'ignore' });
          console.log(`🧹 Cleared previous process on port ${port} (PID: ${pid})`);
        } catch (e) {}
      }
    }
  } catch (e) {
    // Port is free, nothing to kill
  }
}

freePort(5000);
freePort(3000);

const backendDir = path.join(__dirname, 'backend');
const frontendDir = path.join(__dirname, 'frontend');

console.log('🚀 Starting DoFo Pet Adoption & Marketplace...');
console.log('📦 Starting Backend on http://localhost:5000...');
console.log('🌐 Starting Frontend on http://localhost:3000...');

// Start Backend directly with node
const backend = spawn(process.execPath, ['src/server.js'], {
  cwd: backendDir,
  stdio: 'inherit',
});

// Start Frontend directly with node
const nextBin = path.join(frontendDir, 'node_modules', 'next', 'dist', 'bin', 'next');
const frontend = spawn(process.execPath, [nextBin, 'dev', '-p', '3000'], {
  cwd: frontendDir,
  stdio: 'inherit',
});

const cleanup = () => {
  console.log('\nStopping servers...');
  backend.kill();
  frontend.kill();
  process.exit(0);
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
