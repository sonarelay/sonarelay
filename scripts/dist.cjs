const { spawnSync } = require('node:child_process');
const { build, Platform, Arch } = require('electron-builder');
const { root } = require('./release-config.cjs');
(async () => {
  if (process.platform !== 'win32' || process.arch !== 'x64') throw new Error('Build installers on Windows x64.');
  const unpacked = process.argv.includes('--unpacked');
  const config = require('../electron-builder.config.cjs');
  for (const script of unpacked ? ['build'] : ['check', 'test', 'build']) {
    const result = spawnSync(process.execPath, [process.env.npm_execpath, 'run', script], { cwd: root, windowsHide: true, stdio: 'inherit' });
    if (result.error || result.status !== 0) throw new Error(`${script} failed.`);
  }
  await build({ targets: Platform.WINDOWS.createTarget(unpacked ? ['dir'] : ['nsis'], Arch.x64), publish: 'never', config });
})().catch(error => { console.error(error.message); process.exitCode = 1; });
