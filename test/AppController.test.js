import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { AppController } from '../src/controller/AppController.js';
import { AuthService } from '../src/services/AuthService.js';
import { CourseFilter } from '../src/filters/CourseFilter.js';
import { HasSpaceFilter } from '../src/filters/HasSpaceFilter.js';

/**
 * A fake GroupManager that records every call. This lets us test that
 * AppController only checks login and delegates, without needing the
 * teammates' finished classes.
 */
class FakeManager {
  calls = [];
  courses = { SWEN383: { code: 'SWEN383' } };
  findCourse(code) { this.calls.push(['findCourse', code]); return this.courses[code] ?? null; }
  browseGroups(filter) { this.calls.push(['browseGroups', filter]); return []; }
  getMyGroups(s) { this.calls.push(['getMyGroups', s]); return []; }
  createGroup(...args) { this.calls.push(['createGroup', ...args]); return { id: 1 }; }
  joinGroup(...args) { this.calls.push(['joinGroup', ...args]); }
  leaveGroup(...args) { this.calls.push(['leaveGroup', ...args]); }
  addSession(...args) { this.calls.push(['addSession', ...args]); return { start: args[2] }; }
}

let auth, manager, app, sibora;

beforeEach(() => {
  auth = new AuthService();
  manager = new FakeManager();
  app = new AppController(auth, manager);
  sibora = app.register('Sibora', 'sibora@rit.edu', 'secret123');
});

test('every group action needs a logged-in student', () => {
  const actions = [
    () => app.browseGroups('SWEN383'),
    () => app.browseGroupsWithSpace(),
    () => app.getMyGroups(),
    () => app.createGroup('SWEN383', 'Exam prep', 4),
    () => app.joinGroup(1),
    () => app.leaveGroup(1),
    () => app.addSession(1, new Date(Date.now() + 86400000), 'Library'),
    () => app.getNotifications(),
  ];
  for (const action of actions) {
    assert.throws(action, /You must log in first/);
  }
  assert.deepEqual(manager.calls, [], 'GroupManager must not be called');
});

test('login, then logout blocks group actions again', () => {
  app.login('sibora@rit.edu', 'secret123');
  app.getMyGroups();
  app.logout();
  assert.throws(() => app.getMyGroups(), /You must log in first/);
});

test('browseGroups builds a CourseFilter for a known course', () => {
  app.login('sibora@rit.edu', 'secret123');
  app.browseGroups('SWEN383');
  const [name, filter] = manager.calls.at(-1);
  assert.equal(name, 'browseGroups');
  assert.ok(filter instanceof CourseFilter);
});

test('browseGroups with an unknown course throws and does not browse', () => {
  app.login('sibora@rit.edu', 'secret123');
  assert.throws(() => app.browseGroups('NOPE101'), /Unknown course/);
  assert.equal(manager.calls.some(([n]) => n === 'browseGroups'), false);
});

test('browseGroupsWithSpace uses a HasSpaceFilter', () => {
  app.login('sibora@rit.edu', 'secret123');
  app.browseGroupsWithSpace();
  assert.ok(manager.calls.at(-1)[1] instanceof HasSpaceFilter);
});

test('createGroup passes the logged-in student as organiser', () => {
  app.login('sibora@rit.edu', 'secret123');
  app.createGroup('SWEN383', 'Exam prep', 4);
  assert.deepEqual(manager.calls.at(-1),
    ['createGroup', sibora, manager.courses.SWEN383, 'Exam prep', 4]);
});

test('createGroup passes null for an unknown course so the factory rejects it', () => {
  app.login('sibora@rit.edu', 'secret123');
  app.createGroup('NOPE101', 'Exam prep', 4);
  assert.equal(manager.calls.at(-1)[2], null);
});

test('join, leave and addSession pass the logged-in student', () => {
  app.login('sibora@rit.edu', 'secret123');
  const start = new Date(Date.now() + 86400000);
  app.joinGroup(7);
  app.leaveGroup(7);
  app.addSession(7, start, 'Library');
  assert.deepEqual(manager.calls.slice(-3), [
    ['joinGroup', sibora, 7],
    ['leaveGroup', sibora, 7],
    ['addSession', sibora, 7, start, 'Library'],
  ]);
});

test('getNotifications returns the logged-in student\'s list', () => {
  app.login('sibora@rit.edu', 'secret123');
  assert.deepEqual(app.getNotifications(), []);
});
