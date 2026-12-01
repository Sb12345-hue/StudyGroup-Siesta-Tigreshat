// js/domain/StudyGroup.js · Owner: Era
// Subject in the Observer pattern. Created only through GroupFactory.

/** Private key: only GroupFactory.js imports it. The constructor throws without it. */
export const FACTORY_KEY = Symbol('GroupFactory');

export class StudyGroup {
  #closed = false;
  #members = [];
  #sessions = [];
  #observers = [];

  /**
   * @param {symbol} key must be FACTORY_KEY
   * @param {number} id unique group id
   * @param {string} name group name
   * @param {Course} course the course of the group
   * @param {Student} organiser the student who created the group
   * @param {number} maxMembers largest allowed size
   */
  constructor(key, id, name, course, organiser, maxMembers) {
    throw new Error('not implemented');
  }

  /** Adds a student to the group (join). Throws "Group is full" or "Group is closed". */
  addMember(student) { throw new Error('not implemented'); }

  /** Removes a student from the group (leave). */
  removeMember(student) { throw new Error('not implemented'); }

  /** Adds a session and notifies every observer. */
  addSession(session) { throw new Error('not implemented'); }

  /** Closes the group: nobody can join after this. */
  close() { throw new Error('not implemented'); }

  /** @returns {boolean} true when the group has no free places */
  isFull() { throw new Error('not implemented'); }

  /** @returns {boolean} true when the group is closed */
  isClosed() { throw new Error('not implemented'); }

  /** Registers an observer (Observer pattern). */
  attach(observer) { throw new Error('not implemented'); }

  /** Removes an observer (Observer pattern). */
  detach(observer) { throw new Error('not implemented'); }

  /** Calls update() on every observer. */
  #notifyObservers(message) { throw new Error('not implemented'); }
}
