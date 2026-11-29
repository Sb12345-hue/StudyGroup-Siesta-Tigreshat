import { CourseFilter } from '../filters/CourseFilter.js';
import { HasSpaceFilter } from '../filters/HasSpaceFilter.js';

/**
 * Entry point for the user interface (cli.js).
 *
 * It does no business logic itself: it asks AuthService who is logged in and
 * passes the work to GroupManager. Errors are thrown as Error objects with a
 * clear message; the console menu catches them and prints the message.
 */
export class AppController {
  #auth;
  #manager;

  /**
   * @param {import('../services/AuthService.js').AuthService} auth
   * @param {import('../services/GroupManager.js').GroupManager} manager
   */
  constructor(auth, manager) {
    this.#auth = auth;
    this.#manager = manager;
  }

  // ----- Accounts -----

  /** @returns {import('../domain/Student.js').Student} */
  register(name, email, password) {
    return this.#auth.register(name, email, password);
  }

  /** @returns {import('../domain/Student.js').Student} */
  login(email, password) {
    return this.#auth.login(email, password);
  }

  logout() {
    this.#auth.logout();
  }

  /** @returns {string[]} the logged-in student's notifications */
  getNotifications() {
    return this.#requireStudent().getNotifications();
  }

  // ----- Groups -----

  /**
   * Open groups for one course (Strategy: CourseFilter).
   * @param {string} courseCode
   */
  browseGroups(courseCode) {
    this.#requireStudent();
    const course = this.#manager.findCourse(courseCode);
    if (!course) throw new Error(`Unknown course: ${courseCode}`);
    return this.#manager.browseGroups(new CourseFilter(course));
  }

  /** Open groups that are not full (Strategy: HasSpaceFilter). */
  browseGroupsWithSpace() {
    this.#requireStudent();
    return this.#manager.browseGroups(new HasSpaceFilter());
  }

  getMyGroups() {
    return this.#manager.getMyGroups(this.#requireStudent());
  }

  /**
   * The course may be null here; GroupFactory.validate() rejects it (Sequence 1).
   * @param {string} courseCode
   * @param {string} name
   * @param {number} maxMembers
   */
  createGroup(courseCode, name, maxMembers) {
    const organiser = this.#requireStudent();
    const course = this.#manager.findCourse(courseCode);
    return this.#manager.createGroup(organiser, course, name, maxMembers);
  }

  /** @param {number} groupId */
  joinGroup(groupId) {
    this.#manager.joinGroup(this.#requireStudent(), groupId);
  }

  /** @param {number} groupId */
  leaveGroup(groupId) {
    this.#manager.leaveGroup(this.#requireStudent(), groupId);
  }

  /**
   * @param {number} groupId
   * @param {Date} start
   * @param {string} location
   */
  addSession(groupId, start, location) {
    return this.#manager.addSession(this.#requireStudent(), groupId, start, location);
  }

  /**
   * The "not logged in" check at the start of every sequence.
   * @returns {import('../domain/Student.js').Student}
   */
  #requireStudent() {
    const student = this.#auth.getCurrentStudent();
    if (!student) throw new Error('You must log in first');
    return student;
  }
}
