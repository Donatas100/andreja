#!/usr/bin/env node
/**
 * Generate Lithuanian WAV clips via Gemini 3.8 Flash TTS.
 *
 *   export GEMINI_API_KEY=...
 *   node andrejai/scripts/gen-tts.mjs
 *
 * Skips files that already exist unless --force is passed.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'audio');
const API = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const MODEL = 'gemini-3.8-flash-tts';
const VOICE = process.env.GEMINI_TTS_VOICE || 'Kore';
const FORCE = process.argv.includes('--force');
const KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

const STYLE =
  'Warm friendly Lithuanian kindergarten teacher. Clear diction, gentle smile in the voice, slow careful pace for a 6-year-old learning to read. Speak Lithuanian.';

const PRAISE_STYLE =
  'Very warm joyful Lithuanian kindergarten teacher praising a little girl with love and delight. Soft smile, gentle happy cheer, sweet and encouraging, never strict or dry. Speak Lithuanian.';

const WORDS = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'words.json'), 'utf8')
);

const PHRASES = [
  { id: 'teisingai', text: 'Teisingai!', style: PRAISE_STYLE },
  { id: 'saunu', text: 'Šaunu tau!', style: PRAISE_STYLE },
  { id: 'super', text: 'Super!', style: PRAISE_STYLE },
  { id: 'cempione', text: 'Čempionė!', style: PRAISE_STYLE },
  { id: 'bandyk', text: 'Bandyk dar kartą, tu gali.' },
  { id: 'puiku', text: 'Puiku!', style: PRAISE_STYLE },
  { id: 'gerai', text: 'Gerai!', style: PRAISE_STYLE },
  { id: 'taip', text: 'Taip!', style: PRAISE_STYLE },
  { id: 'valio', text: 'Valio!', style: PRAISE_STYLE },
  { id: 'sauniai', text: 'Šauniai!', style: PRAISE_STYLE },
  { id: 'nuostabu', text: 'Nuostabu!', style: PRAISE_STYLE },
];

const NUMBERS = [
  'nulis', 'vienas', 'du', 'trys', 'keturi', 'penki', 'šeši', 'septyni', 'aštuoni', 'devyni',
  'dešimt', 'vienuolika', 'dvylika', 'trylika', 'keturiolika', 'penkiolika', 'šešiolika',
  'septyniolika', 'aštuoniolika', 'devyniolika', 'dvidešimt',
];

function slug(text) {
  return String(text)
    .normalize('NFC')
    .toLowerCase()
    .replace(/ą/g, 'a').replace(/č/g, 'c').replace(/ę/g, 'e').replace(/ė/g, 'e')
    .replace(/į/g, 'i').replace(/š/g, 's').replace(/ų/g, 'u').replace(/ū/g, 'u')
    .replace(/ž/g, 'z')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function parseRetrySec(raw, fallback = 60) {
  const m = String(raw).match(/retry in (\d+)\s*s/i);
  return m ? Number(m[1]) + 2 : fallback;
}

async function synthesize(text, style = STYLE) {
  const body = {
    model: MODEL,
    input: [{
      type: 'user_input',
      content: [{
        type: 'text',
        text,
        annotations: [{ type: 'speech_metadata', style }],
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
    if (res.status === 429 && attempt <= 8) {
      const wait = parseRetrySec(raw, Math.min(70, 10 * attempt));
      process.stdout.write(`(429 wait ${wait}s) `);
      await sleep(wait * 1000);
      continue;
    }
    if (res.status === 402 && attempt <= 3) {
      process.stdout.write('(402 retry) ');
      await sleep(5000);
      continue;
    }
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${raw.slice(0, 400)}`);
    }

    const json = JSON.parse(raw);
    const clips = [];
    for (const step of json.steps || []) {
      for (const part of step.content || []) {
        if (part.type === 'audio' && part.data) clips.push(part.data);
      }
    }
    if (!clips.length && json.output_audio?.data) clips.push(json.output_audio.data);
    if (!clips.length) {
      throw new Error(`No audio in response: ${raw.slice(0, 500)}`);
    }
    return Buffer.from(clips[clips.length - 1], 'base64');
  }
}

async function writeClip(id, text, style = STYLE) {
  const file = path.join(OUT, `${id}.wav`);
  if (!FORCE && fs.existsSync(file) && fs.statSync(file).size > 1000) {
    console.log(`skip  ${id}`);
    return;
  }
  process.stdout.write(`gen   ${id} … `);
  const buf = await synthesize(text, style);
  fs.writeFileSync(file, buf);
  console.log(`${(buf.length / 1024).toFixed(1)} KB`);
  await sleep(6500); // Tier 1 ≈ 10 RPM
}

async function main() {
  if (!KEY) {
    console.error('Set GEMINI_API_KEY (or GOOGLE_API_KEY) first.');
    process.exit(1);
  }
  fs.mkdirSync(OUT, { recursive: true });

  const jobs = [];
  for (const w of WORDS) jobs.push({ id: slug(w), text: w });
  for (const p of PHRASES) jobs.push(p);
  NUMBERS.forEach((word, n) => jobs.push({ id: `n${n}`, text: word }));

  // manifest for the web app
  const manifest = {
    voice: VOICE,
    model: MODEL,
    words: Object.fromEntries(WORDS.map((w) => [w, `${slug(w)}.wav`])),
    phrases: Object.fromEntries(PHRASES.map((p) => [p.id, `${p.id}.wav`])),
    numbers: Object.fromEntries(NUMBERS.map((_, n) => [String(n), `n${n}.wav`])),
  };
  fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

  console.log(`Generating ${jobs.length} clips → ${OUT}`);
  const only = process.argv.find((a) => a.startsWith('--only='));
  const onlyIds = only ? new Set(only.slice(7).split(',').filter(Boolean)) : null;
  for (const job of jobs) {
    if (onlyIds && !onlyIds.has(job.id)) continue;
    try {
      await writeClip(job.id, job.text, job.style || STYLE);
    } catch (e) {
      console.error(`\nFAIL  ${job.id}: ${e.message}`);
      process.exitCode = 1;
      await sleep(1500);
    }
  }
  console.log('Done.');
}

main();
