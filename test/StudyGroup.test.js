import { test } from 'node:test';
import assert from 'node:assert/strict';
import { StudyGroup, FACTORY_KEY } from '../src/domain/StudyGroup.js';
import { GroupObserver } from '../src/observers/GroupObserver.js';
import { LoggingObserver } from '../src/observers/LoggingObserver.js';

/** Test double: a student that records notifications. */
class FakeStudent extends GroupObserver {
  notifications = [];
  update(group, message) { this.notifications.push(message); }
}

const NOW = new Date('2026-12-01T10:00:00Z');
const FUTURE = new Date('2026-12-02T10:00:00Z');

function makeGroup(max = 4) {
  const organiser = new FakeStudent();
  const g = new StudyGroup(FACTORY_KEY, 1, 'Algo', { code: 'CS1' }, organiser, max, () => NOW);
  g.addMember(organiser);
  return { g, organiser };
}

test('constructor throws without the factory key', () => {
  assert.throws(() => new StudyGroup(Symbol('x'), 1, 'n', {}, {}, 4), /GroupFactory/);
});

test('addMember: rejects duplicates, full and closed groups', () => {
  const { g, organiser } = makeGroup(2);
  assert.throws(() => g.addMember(organiser), /Already a member/);
  g.addMember(new FakeStudent());
  assert.ok(g.isFull());
  assert.throws(() => g.addMember(new FakeStudent()), /full/);
});

test('removeMember: not a member throws', () => {
  const { g } = makeGroup();
  assert.throws(() => g.removeMember(new FakeStudent()), /Not a member/);
});

test('addSession rules: organiser only, future only, open only', () => {
  const { g, organiser } = makeGroup();
  const other = new FakeStudent();
  g.addMember(other);
  assert.throws(() => g.addSession(other, FUTURE, 'Lab'), /organiser/);
  assert.throws(() => g.addSession(organiser, new Date('2026-11-01'), 'Lab'), /future/);
  assert.throws(() => g.addSession(organiser, NOW, 'Lab'), /future/);
  const s = g.addSession(organiser, FUTURE, 'Lab');
  assert.equal(s.location, 'Lab');
  assert.equal(g.sessions.length, 1);
  g.removeMember(organiser);
  assert.throws(() => g.addSession(organiser, FUTURE, 'Lab'), /closed/);
});

test('observer: a new session notifies all members', () => {
  const { g, organiser } = makeGroup();
  const a = new FakeStudent();
  const b = new FakeStudent();
  g.addMember(a);
  g.addMember(b);
  g.addSession(organiser, FUTURE, 'Lab');
  for (const m of [organiser, a, b]) {
    assert.equal(m.notifications.length, 1);
    assert.match(m.notifications[0], /New session on/);
  }
});

test('observer: a member who left is not notified', () => {
  const { g, organiser } = makeGroup();
  const a = new FakeStudent();
  g.addMember(a);
  g.removeMember(a);
  g.addSession(organiser, FUTURE, 'Lab');
  assert.equal(a.notifications.length, 0);
});

test('observer: closure notifies only the remaining members', () => {
  const { g, organiser } = makeGroup();
  const a = new FakeStudent();
  const b = new FakeStudent();
  g.addMember(a);
  g.addMember(b);
  g.removeMember(b);
  g.removeMember(organiser);
  assert.ok(g.isClosed());
  assert.deepEqual(a.notifications, ['Group closed']);
  assert.deepEqual(organiser.notifications, []);
  assert.deepEqual(b.notifications, []);
  assert.throws(() => g.addMember(new FakeStudent()), /closed/);
});

test('observer: LoggingObserver plugs in without changing StudyGroup', () => {
  const { g, organiser } = makeGroup();
  const lines = [];
  const logger = new LoggingObserver((l) => lines.push(l));
  g.attach(logger);
  g.attach(logger); // attaching twice does not log twice
  g.addSession(organiser, FUTURE, 'Lab');
  g.removeMember(organiser);
  assert.equal(lines.length, 2);
  assert.match(lines[0], /Group #1 "Algo": New session on/);
  assert.match(lines[1], /Group closed/);
  assert.deepEqual(logger.entries, lines);
});

test('GroupObserver base class throws "not implemented"', () => {
  assert.throws(() => new GroupObserver().update({}, 'x'), /Not implemented/);
});
