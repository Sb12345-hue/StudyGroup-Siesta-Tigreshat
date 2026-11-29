import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Student } from '../src/domain/Student.js';
import { StudyGroup, FACTORY_KEY } from '../src/domain/StudyGroup.js';

const NOW = new Date('2026-12-01T10:00:00Z');
const FUTURE = new Date('2026-12-02T10:00:00Z');

function makeGroup() {
  const organiser = new Student(1, 'Org', 'org@rit.edu', 'secret123');
  const g = new StudyGroup(FACTORY_KEY, 1, 'Algo', { code: 'CS1' }, organiser, 4, () => NOW);
  g.addMember(organiser);
  return { g, organiser };
}

test('Student.update stores the message in notifications', () => {
  const s = new Student(1, 'A', 'a@rit.edu', 'secret123');
  s.update({}, 'hello');
  assert.deepEqual(s.getNotifications(), ['hello']);
});

test('real students receive a session notification and the closure notice', () => {
  const { g, organiser } = makeGroup();
  const member = new Student(2, 'Mem', 'mem@rit.edu', 'secret123');
  g.addMember(member);
  g.addSession(organiser, FUTURE, 'Library');
  assert.equal(member.getNotifications().length, 1);
  assert.match(member.getNotifications()[0], /New session on/);
  g.removeMember(organiser);
  assert.equal(member.getNotifications()[1], 'Group closed');
  assert.equal(organiser.getNotifications().length, 1);
});
