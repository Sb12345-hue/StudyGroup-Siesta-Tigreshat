
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GroupManager } from '../src/services/GroupManager.js';
import { Course } from '../src/domain/Course.js';

test('adds and finds a course', () => {
  const manager = new GroupManager();
  const course = new Course('CS101', 'Computer Science');

  manager.addCourse(course);

  assert.equal(manager.findCourse('CS101'), course);
});

test('returns null when course does not exist', () => {
  const manager = new GroupManager();

  assert.equal(manager.findCourse('UNKNOWN'), null);
});

test('rejects an invalid course', () => {
  const manager = new GroupManager();

  assert.throws(
    () => manager.addCourse(null),
    /valid course/
  );
});

test('rejects duplicate course codes', () => {
  const manager = new GroupManager();
  const first = new Course('CS101', 'Computer Science');
  const second = new Course('CS101', 'Another Course');

  manager.addCourse(first);

  assert.throws(
    () => manager.addCourse(second),
    /already exists/
  );
});

test('creates and stores a group through GroupFactory', () => {
  const manager = new GroupManager();
  const course = new Course('CS101', 'Computer Science');
  const organiser = {};

  const group = manager.createGroup(
    organiser,
    course,
    'Algorithms',
    4
  );

  assert.equal(group.name, 'Algorithms');
  assert.equal(group.course, course);
  assert.equal(group.members[0], organiser);
});
