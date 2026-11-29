import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AuthService } from '../src/services/AuthService.js';

test('register creates a student with a new id each time', () => {
  const auth = new AuthService();
  const a = auth.register('Artesa', 'artesa@rit.edu', 'secret123');
  const b = auth.register('Dea', 'dea@rit.edu', 'secret123');
  assert.equal(a.id, 1);
  assert.equal(b.id, 2);
});

test('register does not log the student in', () => {
  const auth = new AuthService();
  auth.register('Era', 'era@rit.edu', 'secret123');
  assert.equal(auth.getCurrentStudent(), null);
});

test('register rejects an email that is already used (case-insensitive)', () => {
  const auth = new AuthService();
  auth.register('Era', 'era@rit.edu', 'secret123');
  assert.throws(() => auth.register('Era 2', 'ERA@rit.edu ', 'secret123'),
    /already registered/);
});

test('register rejects empty name, bad email and short password', () => {
  const auth = new AuthService();
  assert.throws(() => auth.register('  ', 'x@rit.edu', 'secret123'), /Name/);
  assert.throws(() => auth.register('X', 'not-an-email', 'secret123'), /email/);
  assert.throws(() => auth.register('X', 'x@rit.edu', '12345'), /at least 6/);
});

test('login with the right password sets the current student', () => {
  const auth = new AuthService();
  const s = auth.register('Sibora', 'sibora@rit.edu', 'secret123');
  assert.equal(auth.login('Sibora@RIT.edu', 'secret123'), s);
  assert.equal(auth.getCurrentStudent(), s);
});

test('login gives the same error for unknown email and wrong password', () => {
  const auth = new AuthService();
  auth.register('Sibora', 'sibora@rit.edu', 'secret123');
  assert.throws(() => auth.login('nobody@rit.edu', 'secret123'), /Invalid email or password/);
  assert.throws(() => auth.login('sibora@rit.edu', 'wrong-pass'), /Invalid email or password/);
  assert.equal(auth.getCurrentStudent(), null);
});

test('logout clears the current student', () => {
  const auth = new AuthService();
  auth.register('Sibora', 'sibora@rit.edu', 'secret123');
  auth.login('sibora@rit.edu', 'secret123');
  auth.logout();
  assert.equal(auth.getCurrentStudent(), null);
});

test('logout when nobody is logged in throws', () => {
  const auth = new AuthService();
  assert.throws(() => auth.logout(), /Not logged in/);
});
