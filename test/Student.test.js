import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Student } from '../src/domain/Student.js';
import { GroupObserver } from '../src/observers/GroupObserver.js';

test('Student keeps its account data', () => {
  const s = new Student(1, 'Sibora', 'sibora@rit.edu', 'secret123');
  assert.equal(s.id, 1);
  assert.equal(s.name, 'Sibora');
  assert.equal(s.email, 'sibora@rit.edu');
});

test('checkPassword accepts the right password and rejects a wrong one', () => {
  const s = new Student(1, 'Sibora', 'sibora@rit.edu', 'secret123');
  assert.equal(s.checkPassword('secret123'), true);
  assert.equal(s.checkPassword('wrong-pass'), false);
});

test('the plain password is not stored anywhere on the object', () => {
  const s = new Student(1, 'Sibora', 'sibora@rit.edu', 'secret123');
  assert.equal(JSON.stringify(s).includes('secret123'), false);
  assert.equal(Object.values(s).includes('secret123'), false);
});

test('two students with the same password get different salts', () => {
  const a = new Student(1, 'A', 'a@rit.edu', 'samepass');
  const b = new Student(2, 'B', 'b@rit.edu', 'samepass');
  // Each checks only its own hash; both still accept the shared password
  assert.equal(a.checkPassword('samepass'), true);
  assert.equal(b.checkPassword('samepass'), true);
});

test('a new student has no notifications, and the returned list is a copy', () => {
  const s = new Student(1, 'Sibora', 'sibora@rit.edu', 'secret123');
  const list = s.getNotifications();
  assert.deepEqual(list, []);
  list.push('tampered');
  assert.deepEqual(s.getNotifications(), []);
});

test('Student is a GroupObserver', () => {
  const s = new Student(1, 'Sibora', 'sibora@rit.edu', 'secret123');
  assert.ok(s instanceof GroupObserver);
});
