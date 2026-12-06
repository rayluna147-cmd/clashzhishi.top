#!/usr/bin/env node
/**
 * Non-blocking Git add + commit + push helper for clashzhishi.top
 * Always sets GIT_TERMINAL_PROMPT=0 and GCM_INTERACTIVE=never so it never hangs.
 */

import { execSync } from 'node:child_process';

const env = {
  ...process.env,
  GIT_TERMINAL_PROMPT: '0',
  GCM_INTERACTIVE: 'never',
};

function run(cmd, timeoutMs = 45000) {
  return execSync(cmd, {
    env,
    stdio: 'pipe',
    encoding: 'utf-8',
    timeout: timeoutMs,
  }).trim();
}

const msgArg = process.argv.slice(2).join(' ').trim();
const commitMsg = msgArg || `chore: sync site updates (${new Date().toISOString().slice(0, 16).replace('T', ' ')})`;

try {
  run('git add -A');
  const status = run('git status --porcelain');
  if (status) {
    console.log('[git-push] Committing staged changes...');
    run(`git commit -m "${commitMsg.replace(/"/g, "'")}"`);
  } else {
    console.log('[git-push] Working tree clean, checking unpushed commits...');
  }

  console.log('[git-push] Pushing to origin main (non-interactive)...');
  const sslFlag = process.env.GIT_SSL_CAINFO ? '-c http.sslBackend=openssl ' : '';
  const out = run(`git ${sslFlag}push -u origin main`, 60000);
  if (out) console.log(out);
  console.log('[git-push] Push succeeded.');
} catch (err) {
  console.error('[git-push] Error:', err.stderr?.toString() || err.message);
  process.exit(1);
}
