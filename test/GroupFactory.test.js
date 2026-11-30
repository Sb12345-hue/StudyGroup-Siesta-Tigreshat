
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GroupFactory } from '../src/services/GroupFactory.js';
import { GroupObserver } from '../src/observers/GroupObserver.js';

/** Test double: a student that can receive notifications. */
class FakeStudent extends GroupObserver {
  update(group, message) {}
}

const course = {
  code: 'CS1',
  title: 'Example Course'
};

function makeFactory() {
  return {
    factory: new GroupFactory(),
    organiser: new FakeStudent()
  };
}

test('creates a group with maximum size 2', () => {
  const { factory, organiser } = makeFactory();

  const group = factory.createGroup(organiser, course, 'Algorithms', 2);

  assert.equal(group.name, 'Algorithms');
  assert.equal(group.maxMembers, 2);
  assert.equal(group.members.length, 1);
  assert.equal(group.members[0], organiser);
});

test('creates a group with maximum size 12', () => {
  const { factory, organiser } = makeFactory();

  const group = factory.createGroup(organiser, course, 'Networking', 12);

  assert.equal(group.maxMembers, 12);
  assert.equal(group.members[0], organiser);
});

test('rejects group size 1', () => {
  const { factory, organiser } = makeFactory();

  assert.throws(
    () => factory.createGroup(organiser, course, 'Algorithms', 1),
    /between 2 and 12/
  );
});

test('rejects group size 13', () => {
  const { factory, organiser } = makeFactory();

  assert.throws(
    () => factory.createGroup(organiser, course, 'Algorithms', 13),
    /between 2 and 12/
  );
});

test('rejects an empty group name', () => {
  const { factory, organiser } = makeFactory();

  assert.throws(
    () => factory.createGroup(organiser, course, '   ', 4),
    /Group name is required/
  );
});

test('rejects an unknown course', () => {
  const { factory, organiser } = makeFactory();

  assert.throws(
    () => factory.createGroup(organiser, null, 'Algorithms', 4),
    /valid course/
  );
});

test('assigns unique IDs to groups created by the same factory', () => {
  const { factory, organiser } = makeFactory();

  const first = factory.createGroup(organiser, course, 'Algorithms', 4);
  const second = factory.createGroup(organiser, course, 'Networking', 6);

  assert.notEqual(first.id, second.id);
});
