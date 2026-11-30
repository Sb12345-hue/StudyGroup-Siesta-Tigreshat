import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GroupManager } from '../src/services/GroupManager.js';
import { Course } from '../src/domain/Course.js';
import { Student } from '../src/domain/Student.js';
import { GroupFilter } from '../src/filters/GroupFilter.js';
import { CourseFilter } from '../src/filters/CourseFilter.js';
import { HasSpaceFilter } from '../src/filters/HasSpaceFilter.js';
import { DayFilter } from '../src/filters/DayFilter.js';

const swen = new Course('SWEN383', 'Software Design');
const math = new Course('MATH101', 'Calculus');

// 7 January 2030 is a Monday, 8 January 2030 a Tuesday
const monday = new Date(2030, 0, 7, 10, 0);
const tuesday = new Date(2030, 0, 8, 10, 0);

function setup() {
  const manager = new GroupManager();
  manager.addCourse(swen);
  manager.addCourse(math);
  const ana = new Student(1, 'Ana', 'ana@rit.edu', 'secret123');
  const ben = new Student(2, 'Ben', 'ben@rit.edu', 'secret123');
  const designGroup = manager.createGroup(ana, swen, 'Patterns', 2);
  const calcGroup = manager.createGroup(ben, math, 'Limits', 4);
  return { manager, ana, ben, designGroup, calcGroup };
}

test('GroupFilter base class throws "not implemented"', () => {
  assert.throws(() => new GroupFilter().matches({}), /Not implemented/);
});

test('CourseFilter matches only groups of its course', () => {
  const { designGroup, calcGroup } = setup();
  const filter = new CourseFilter(swen);
  assert.equal(filter.matches(designGroup), true);
  assert.equal(filter.matches(calcGroup), false);
});

test('CourseFilter needs a course', () => {
  assert.throws(() => new CourseFilter(null), /needs a course/);
});

test('HasSpaceFilter rejects full groups', () => {
  const { designGroup, calcGroup } = setup();
  designGroup.addMember(new Student(3, 'Cleo', 'cleo@rit.edu', 'secret123'));            // size 2: organiser + 1 = full
  const filter = new HasSpaceFilter();
  assert.equal(filter.matches(designGroup), false);
  assert.equal(filter.matches(calcGroup), true);
});

test('DayFilter matches groups with a session on that day', () => {
  const { ana, ben, designGroup, calcGroup } = setup();
  designGroup.addSession(ana, monday, 'Library');
  calcGroup.addSession(ben, tuesday, 'Room 12');
  const filter = new DayFilter('Monday');
  assert.equal(filter.day, 'Monday');
  assert.equal(filter.matches(designGroup), true);
  assert.equal(filter.matches(calcGroup), false);
  assert.equal(new DayFilter(2).matches(calcGroup), true);   // 2 = Tuesday
});

test('DayFilter rejects an invalid day', () => {
  assert.throws(() => new DayFilter('Funday'), /Invalid day/);
  assert.throws(() => new DayFilter(7), /Invalid day/);
});

test('browseGroups returns only groups the filter accepts', () => {
  const { manager, designGroup } = setup();
  assert.deepEqual(manager.browseGroups(new CourseFilter(swen)), [designGroup]);
  assert.equal(manager.browseGroups(new HasSpaceFilter()).length, 2);
});

test('browseGroups hides closed groups', () => {
  const { manager, ana, designGroup } = setup();
  designGroup.removeMember(ana);        // organiser leaves -> group closes
  assert.deepEqual(manager.browseGroups(new CourseFilter(swen)), []);
});

test('browseGroups works with a new filter without any change (Strategy)', () => {
  const { manager, calcGroup } = setup();
  class NameFilter extends GroupFilter {
    matches(group) { return group.name.includes('Lim'); }
  }
  assert.deepEqual(manager.browseGroups(new NameFilter()), [calcGroup]);
});

test('browseGroups rejects a missing filter', () => {
  const { manager } = setup();
  assert.throws(() => manager.browseGroups(null), /valid filter/);
});
