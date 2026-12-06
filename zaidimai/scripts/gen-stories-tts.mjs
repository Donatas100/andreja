#!/usr/bin/env node
/**
 * Generate Gemini TTS WAV clips for fairy-tale story pages.
 *
 *   export GEMINI_API_KEY=...
 *   node scripts/gen-stories-tts.mjs
 *   node scripts/gen-stories-tts.mjs --force
 *   node scripts/gen-stories-tts.mjs --only=dragon-0,moon-1
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA = path.join(__dirname, '..', 'stories', 'data.json');
const OUT = path.join(__dirname, '..', 'audio', 'stories');
const API = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const MODEL = 'gemini-3.8-flash-tts';
const VOICE = process.env.GEMINI_TTS_VOICE || 'Kore';
const FORCE = process.argv.includes('--force');
const KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

const STYLE =
  'Warm magical Lithuanian fairy-tale narrator for a 5–6 year old child. Soft smile, gentle wonder, clear slow storytelling pace, cozy bedtime-story feeling. Speak Lithuanian naturally.';

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function parseRetrySec(raw, fallback = 60) {
  const m = String(raw).match(/retry in (\d+)\s*s/i);
  return m ? Number(m[1]) + 2 : fallback;
}

function pageId(storyId, index) {
  return `${storyId}-${index}`;
}

async function synthesize(text) {
  const body = {
    model: MODEL,
    input: [{
      type: 'user_input',
      content: [{
        type: 'text',
        text,
        annotations: [{ type: 'speech_metadata', style: STYLE }],
      }],
    }],
    response_format: { type: 'audio' },
    generation_config: {
      speech_config: [{ voice: VOICE, language: 'lt-LT' }],
    },
  };

  let attempt = 0;
  while (true) {
    attempt += 1;
    const res = await fetch(API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': KEY,
      },
      body: JSON.stringify(body),
    });

    const raw = await res.text();
    if (res.status === 429 && attempt <= 12) {
      const wait = parseRetrySec(raw, Math.min(120, 15 * attempt));
      process.stdout.write(`(429 wait ${wait}s) `);
      await sleep(wait * 1000);
      continue;
    }
    if (res.status === 402 && attempt <= 5) {
      process.stdout.write('(402 retry) ');
      await sleep(8000);
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${raw.slice(0, 400)}`);

    const json = JSON.parse(raw);
    const clips = [];
    for (const step of json.steps || []) {
      for (const part of step.content || []) {
        if (part.type === 'audio' && part.data) clips.push(part.data);
      }
    }
    if (!clips.length && json.output_audio?.data) clips.push(json.output_audio.data);
    if (!clips.length) throw new Error(`No audio in response: ${raw.slice(0, 500)}`);
    return Buffer.from(clips[clips.length - 1], 'base64');
  }
}

async function writeClip(id, text) {
  const file = path.join(OUT, `${id}.wav`);
  if (!FORCE && fs.existsSync(file) && fs.statSync(file).size > 1000) {
    console.log(`skip  ${id}`);
    return;
  }
  process.stdout.write(`gen   ${id} … `);
  const buf = await synthesize(text);
  fs.writeFileSync(file, buf);
  console.log(`${(buf.length / 1024).toFixed(1)} KB`);
  await sleep(7500);
}

async function main() {
  if (!KEY) {
    console.error('Set GEMINI_API_KEY (or GOOGLE_API_KEY) first.');
    process.exit(1);
  }
  fs.mkdirSync(OUT, { recursive: true });
  const data = JSON.parse(fs.readFileSync(DATA, 'utf8'));
  const pages = [];
  for (const story of data.stories || []) {
    (story.pages || []).forEach((page, i) => {
      pages.push({ id: pageId(story.id, i), text: page.say });
    });
  }

  const only = process.argv.find((a) => a.startsWith('--only='));
  const onlyIds = only ? new Set(only.slice(7).split(',').filter(Boolean)) : null;

  console.log(`Generating ${pages.length} story clips → ${OUT}`);
  for (const page of pages) {
    if (onlyIds && !onlyIds.has(page.id)) continue;
    try {
      await writeClip(page.id, page.text);
    } catch (e) {
      console.error(`\nFAIL  ${page.id}: ${e.message}`);
      process.exitCode = 1;
      await sleep(2500);
    }
  }

  const manifest = { voice: VOICE, model: MODEL, clips: {} };
  for (const page of pages) {
    const file = path.join(OUT, `${page.id}.wav`);
    if (fs.existsSync(file) && fs.statSync(file).size > 1000) {
      manifest.clips[page.id] = `${page.id}.wav`;
    }
  }
  fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log('Done.', Object.keys(manifest.clips).length, '/', pages.length, 'clips');
}

main();
