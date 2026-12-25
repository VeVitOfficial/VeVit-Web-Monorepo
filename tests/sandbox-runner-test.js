'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {
  isSandboxResultMessage,
  normalizeSandboxLogs,
} = require('../public/edu/assets/js/sandbox-runner.js');

const frameWindow = {};
const nonce = '0123456789abcdef0123456789abcdef';
const valid = {
  origin: 'null',
  source: frameWindow,
  data: {
    type: 'vevit-sandbox-result',
    nonce,
    logs: ['ahoj', '[WARN] pozor'],
    error: null,
  },
};

assert.equal(isSandboxResultMessage(valid, frameWindow, nonce), true);
assert.equal(isSandboxResultMessage({ ...valid, origin: 'https://vevit.cz' }, frameWindow, nonce), false);
assert.equal(isSandboxResultMessage({ ...valid, source: {} }, frameWindow, nonce), false);
assert.equal(isSandboxResultMessage({ ...valid, data: { ...valid.data, nonce: 'wrong' } }, frameWindow, nonce), false);
assert.equal(isSandboxResultMessage({ ...valid, data: { ...valid.data, extra: true } }, frameWindow, nonce), false);
assert.equal(isSandboxResultMessage({ ...valid, data: { ...valid.data, logs: [{ unsafe: true }] } }, frameWindow, nonce), false);
assert.deepEqual(normalizeSandboxLogs(['ok', 12, null, { unsafe: true }]), ['ok', '12', 'null', '[object Object]']);

const frameSource = fs.readFileSync(path.join(__dirname, '../public/edu/assets/js/sandbox-frame.js'), 'utf8');
assert.match(frameSource, /event\.origin === expectedParentOrigin/);
assert.match(frameSource, /event\.source === window\.parent/);
assert.match(frameSource, /data\.nonce/);
assert.match(frameSource, /window\.parent\.postMessage\([^;]+expectedParentOrigin\)/s);
assert.doesNotMatch(frameSource, /window\.parent\.postMessage\([^;]+,\s*["']\*["']\s*\)/s);

const exerciseSource = fs.readFileSync(path.join(__dirname, '../src/components/edu/blocks/exercise.tsx'), 'utf8');
assert.doesNotMatch(exerciseSource, /new Function|eval\s*\(/);

// Kurzy programování: kód žáka běží jen v izolovaném iframe, nikdy na stránce.
const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const exerciseCode = read('src/components/edu/blocks/exercise-code.tsx');
assert.doesNotMatch(exerciseCode, /new Function|eval\s*\(|allow-same-origin/);
assert.match(exerciseCode, /sandbox="allow-scripts"/);
const codeRunner = read('src/lib/edu/code-runner.ts');
assert.match(codeRunner, /setAttribute\("sandbox", "allow-scripts"\)/);
assert.match(codeRunner, /e\.source !== frame\.contentWindow \|\| e\.data\?\.nonce !== nonce/);
assert.doesNotMatch(codeRunner, /allow-same-origin/);
const runnerFrame = read('public/edu/assets/runner/frame.js');
assert.match(runnerFrame, /event\.source !== window\.parent \|\| event\.origin !== parentOrigin/);
assert.match(read('public/edu/code-runner.html'), /default-src 'none'.*connect-src 'self'/);

process.stdout.write('sandbox-runner-test: PASS\n');
