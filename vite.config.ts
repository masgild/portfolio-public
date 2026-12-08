import path from 'path';
import { execFileSync } from 'node:child_process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function getLastUpdated(): string | null {
  // The triggering push is stable even when a workflow is rerun later.
  const pushedAt = process.env.PORTFOLIO_PUSHED_AT?.trim();
  if (pushedAt) {
    const date = new Date(/^\d+$/.test(pushedAt) ? Number(pushedAt) * 1000 : pushedAt);
    if (!Number.isFinite(date.getTime()) || date.getTime() <= 0) {
      throw new Error('PORTFOLIO_PUSHED_AT must be a valid push timestamp.');
    }
    return date.toISOString();
  }

  if (process.env.GITHUB_ACTIONS === 'true') {
    throw new Error('PORTFOLIO_PUSHED_AT is required for deployment builds.');
  }

  try {
    const committedAt = execFileSync('git', ['log', '-1', '--format=%cI'], {
      cwd: __dirname,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim();
    return new Date(committedAt).toISOString();
  } catch {
    console.warn('Git metadata unavailable; omitting the last-updated date.');
    return null;
  }
}

export default defineConfig(() => {
  return {
    base: '/',
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react(), tailwindcss()],
    define: {
      __LAST_UPDATED__: JSON.stringify(getLastUpdated()),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      }
    }
  };
});
