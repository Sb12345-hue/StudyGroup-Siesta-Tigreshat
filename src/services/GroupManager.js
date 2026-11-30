
import { GroupFactory } from './GroupFactory.js';

export class GroupManager {
  #courses = new Map();
  #groups = [];
  #factory = new GroupFactory();

  addCourse(course) {
    if (!course || !course.code) {
      throw new Error('A valid course is required');
    }

    if (this.#courses.has(course.code)) {
      throw new Error(`Course already exists: ${course.code}`);
    }

    this.#courses.set(course.code, course);
  }

  findCourse(code) {
    return this.#courses.get(code) ?? null;
  }

  /**
   * Strategy: returns the open groups that the given filter accepts.
   * This method works with any GroupFilter and never needs to change
   * when a new search option is added.
   * @param {import('../filters/GroupFilter.js').GroupFilter} filter
   * @returns {import('../domain/StudyGroup.js').StudyGroup[]} matching open groups
   */
  browseGroups(filter) {
    if (!filter || typeof filter.matches !== 'function') {
      throw new Error('A valid filter is required');
    }
    return this.#groups.filter((group) => !group.isClosed() && filter.matches(group));
  }

  getMyGroups(student) {
    throw new Error('Not implemented: GroupManager.getMyGroups');
  }

  createGroup(organiser, course, name, maxMembers) {
    const group = this.#factory.createGroup(
      organiser,
      course,
      name,
      maxMembers
    );

    this.#groups.push(group);

    return group;
  }

  joinGroup(student, groupId) {
    throw new Error('Not implemented: GroupManager.joinGroup');
  }

  leaveGroup(student, groupId) {
    throw new Error('Not implemented: GroupManager.leaveGroup');
  }

  addSession(student, groupId, start, location) {
    throw new Error('Not implemented: GroupManager.addSession');
  }
}
