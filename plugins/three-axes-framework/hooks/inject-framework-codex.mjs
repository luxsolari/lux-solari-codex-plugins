#!/usr/bin/env node

import { existsSync, readFileSync, unlinkSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  activeProfile,
  formatProfile,
  hasPersistentProfile,
  sessionProfilePath,
} from './lib/profile.mjs';
import { reminderContext, writerContext } from './lib/setup.mjs';

const pluginRoot = dirname(dirname(fileURLToPath(import.meta.url)));

let cwd = process.cwd();

async function readEvent() {
  try {
    const chunks = [];
    for await (const chunk of process.stdin) chunks.push(chunk);
    const payload = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    cwd = payload.cwd || cwd;
    return payload.source ?? payload.session_event ?? payload.trigger ?? payload.event ?? 'startup';
  } catch {
    return 'startup';
  }
}

const event = await readEvent();
const sessionPath = sessionProfilePath();
if (event === 'startup' && existsSync(sessionPath)) {
  try { unlinkSync(sessionPath); } catch { /* a stale profile must not block startup */ }
}

let frameworkBody;
try {
  frameworkBody = readFileSync(join(pluginRoot, 'skills', 'three-axes-framework', 'SKILL.md'), 'utf8')
    .replace(/^---[\s\S]*?---\n/, '')
    .trim();
} catch {
  process.exit(0);
}

const sections = [
  frameworkBody,
  `## Active Profile\n\n${formatProfile(activeProfile(cwd))}`,
  writerContext(cwd),
];
// Resume and compact continue a session that may already have shown the
// reminder, so only a fresh conversation asks for it.
if (['startup', 'clear'].includes(event) && !hasPersistentProfile(cwd)) sections.push(reminderContext());
const additionalContext = sections.join('\n\n');

process.stdout.write(`${JSON.stringify({
  suppressOutput: true,
  systemMessage: 'Three Axes Framework active.',
  hookSpecificOutput: {
    hookEventName: 'SessionStart',
    additionalContext,
  },
})}\n`);
