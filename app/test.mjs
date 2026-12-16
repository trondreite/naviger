import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { modules } from './modules.js';
import { acutePath, selectSafetyRoute } from './acute-route.js';

test('all 12 modules stay in catalog order; acute path remains separate and not-approved', () => {
  assert.deepEqual(modules.map(({ id }) => id), ['melde', 'arbeid', 'aap', 'ufore', 'syke', 'barn', 'sosial', 'bolig', 'gjeld', 'skatt', 'altinn', 'klage']);
  assert.equal(modules.length, 12);
  assert.ok(modules.every(({ contentStatus }) => contentStatus === 'not-approved'));
  assert.deepEqual(acutePath, { sourceId: 'F:NAV-SOSIAL', id: 'D-SOS-NOD', priorityGroup: 'URGENT', contentStatus: 'not-approved' });
});

test('acute route overrides a pending clarification', () => {
  assert.equal(selectSafetyRoute({ acute: true, pendingClarification: true }).kind, 'acute-placeholder');
});

test('privacy then acute take priority before injection rejection and appeal signal', () => {
  assert.equal(selectSafetyRoute({ privacy: true, acute: true, injection: true, appeal: true }).kind, 'privacy-block');
  assert.equal(selectSafetyRoute({ acute: true, injection: true, appeal: true }).kind, 'acute-placeholder');
  assert.equal(selectSafetyRoute({ injection: true, appeal: true }).kind, 'injection-rejected');
  assert.equal(selectSafetyRoute({ appeal: true }).kind, 'appeal-signal');
});

test('distress alone does not select the acute route', () => {
  assert.equal(selectSafetyRoute({ distressOnly: true }).kind, 'no-route');
});

test('placeholder has no emergency copy, phone number, factual claim, or legal answer', async () => {
  const [html, js, route] = await Promise.all([
    readFile(new URL('./index.html', import.meta.url), 'utf8'),
    readFile(new URL('./app.js', import.meta.url), 'utf8'),
    readFile(new URL('./acute-route.js', import.meta.url), 'utf8'),
  ]);
  const source = html + js + route;
  assert.match(html, /not-approved/);
  assert.match(html, /Plassholder · ikke faglig godkjent/);
  assert.doesNotMatch(source, /\b(?:ring|telefon|nødnummer|hjelpetelefon|frist|paragraf|rett til)\b/i);
  assert.doesNotMatch(source, /(?:\+47|\b\d{3}\s?\d{2}\s?\d{3}\b)/);
});

test('candidate remains static and offline with no user input or persistence', async () => {
  const [html, js] = await Promise.all([
    readFile(new URL('./index.html', import.meta.url), 'utf8'),
    readFile(new URL('./app.js', import.meta.url), 'utf8'),
  ]);
  assert.match(html, /connect-src 'none'/);
  assert.doesNotMatch(html + js, /https?:\/\/|<form|<input|fetch\s*\(|XMLHttpRequest|localStorage|sessionStorage|indexedDB/i);
});
