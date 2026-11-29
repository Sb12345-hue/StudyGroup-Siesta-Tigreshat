import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { GroupObserver } from '../observers/GroupObserver.js';

const KEY_LENGTH = 64;

/**
 * A registered student.
 *
 * Holds account data and the student's in-app notifications.
 * The plain password is never stored: only a random salt and the scrypt hash.
 * Student is also a GroupObserver, so a StudyGroup can notify it (Observer pattern).
 */
export class Student extends GroupObserver {
  #id;
  #name;
  #email;
  #salt;
  #passwordHash;
  #notifications = [];

  /**
   * @param {number} id
   * @param {string} name
   * @param {string} email
   * @param {string} password plain-text password; hashed here and then discarded
   */
  constructor(id, name, email, password) {
    super();
    this.#id = id;
    this.#name = name;
    this.#email = email;
    this.#salt = randomBytes(16).toString('hex');
    this.#passwordHash = Student.#hash(password, this.#salt);
  }

  /** @returns {number} */
  get id() { return this.#id; }

  /** @returns {string} */
  get name() { return this.#name; }

  /** @returns {string} */
  get email() { return this.#email; }

  /**
   * Checks a password against the stored hash.
   * @param {string} password
   * @returns {boolean}
   */
  checkPassword(password) {
    const candidate = Buffer.from(Student.#hash(password, this.#salt), 'hex');
    const stored = Buffer.from(this.#passwordHash, 'hex');
    return timingSafeEqual(candidate, stored);
  }

  /**
   * Returns a copy of the notifications, oldest first,
   * so callers cannot change the student's list.
   * @returns {string[]}
   */
  getNotifications() {
    return [...this.#notifications];
  }

  /**
   * GroupObserver: called by a StudyGroup when something happens in it.
   * Implemented by Era (Observer slice).
   * @param {import('./StudyGroup.js').StudyGroup} group
   * @param {string} message
   */
  update(group, message) {
    // TODO (Era): add the message to this.#notifications
    throw new Error('Not implemented: Student.update');
  }

  /**
   * @param {string} password
   * @param {string} salt
   * @returns {string} hex-encoded hash
   */
  static #hash(password, salt) {
    return scryptSync(password, salt, KEY_LENGTH).toString('hex');
  }
}
