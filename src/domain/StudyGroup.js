import { StudySession } from './StudySession.js';

/**
 * Private key: only GroupFactory.js imports it. The StudyGroup constructor
 * throws without it, so groups can only be created through the factory.
 */
export const FACTORY_KEY = Symbol('GroupFactory');

/**
 * A study group. Created only through GroupFactory.
 * It is the subject of the Observer pattern: it only calls update() on its
 * observers and knows nothing about what they do with the message.
 */
export class StudyGroup {
  #id;
  #name;
  #course;
  #organiser;
  #maxMembers;
  #now;
  #closed = false;
  #members = [];
  #sessions = [];
  #observers = [];

  /**
   * @param {symbol} key must be FACTORY_KEY
   * @param {number} id unique group id
   * @param {string} name group name
   * @param {object} course the Course of the group
   * @param {object} organiser the Student who organises the group
   * @param {number} maxMembers maximum size (2-12, validated by the factory)
   * @param {() => Date} [now] clock, replaceable in tests
   */
  constructor(key, id, name, course, organiser, maxMembers, now = () => new Date()) {
    if (key !== FACTORY_KEY) {
      throw new Error('StudyGroup can only be created through GroupFactory');
    }
    this.#id = id;
    this.#name = name;
    this.#course = course;
    this.#organiser = organiser;
    this.#maxMembers = maxMembers;
    this.#now = now;
  }

  /** @returns {number} group id */
  get id() { return this.#id; }

  /** @returns {string} group name */
  get name() { return this.#name; }

  /** @returns {object} the group's Course */
  get course() { return this.#course; }

  /** @returns {object} the organiser */
  get organiser() { return this.#organiser; }

  /** @returns {number} maximum number of members */
  get maxMembers() { return this.#maxMembers; }

  /** @returns {object[]} copy of the member list */
  get members() { return [...this.#members]; }

  /** @returns {StudySession[]} copy of the session list */
  get sessions() { return [...this.#sessions]; }

  /**
   * Adds a member and subscribes them to notifications.
   * @param {object} student the student joining
   * @throws {Error} if the group is closed, full, or the student is already a member
   */
  addMember(student) {
    if (this.#closed) throw new Error('Group is closed');
    if (this.isMember(student)) throw new Error('Already a member of this group');
    if (this.isFull()) throw new Error('Group is full');
    this.#members.push(student);
    this.attach(student);
  }

  /**
   * Removes a member and unsubscribes them. If the organiser leaves, the group
   * closes and the remaining members are notified.
   * @param {object} student the student leaving
   * @throws {Error} if the student is not a member
   */
  removeMember(student) {
    if (!this.isMember(student)) throw new Error('Not a member of this group');
    this.#members = this.#members.filter((m) => m !== student);
    this.detach(student);
    if (student === this.#organiser) {
      this.#close();
      this.#notifyObservers('Group closed');
    }
  }

  /**
   * Adds a study session and notifies all members.
   * @param {object} by the student adding it (must be the organiser)
   * @param {Date} start start time (must be in the future)
   * @param {string} location where the session takes place
   * @returns {StudySession} the new session
   * @throws {Error} if not the organiser, the group is closed, or start is not in the future
   */
  addSession(by, start, location) {
    if (by !== this.#organiser) throw new Error('Only the organiser can add sessions');
    if (this.#closed) throw new Error('Group is closed');
    if (!(start instanceof Date) || Number.isNaN(start.getTime()) || start <= this.#now()) {
      throw new Error('Session must start in the future');
    }
    const session = new StudySession(start, location);
    this.#sessions.push(session);
    this.#notifyObservers(`New session on ${start.toISOString()}`);
    return session;
  }

  /**
   * Subscribes an observer (ignored if already subscribed).
   * @param {object} observer anything with update(group, message)
   */
  attach(observer) {
    if (!this.#observers.includes(observer)) this.#observers.push(observer);
  }

  /**
   * Unsubscribes an observer.
   * @param {object} observer the observer to remove
   */
  detach(observer) {
    this.#observers = this.#observers.filter((o) => o !== observer);
  }

  /**
   * @param {object} student the student to check
   * @returns {boolean} true if the student is a member
   */
  isMember(student) {
    return this.#members.includes(student);
  }

  /** @returns {boolean} true if the group has reached its maximum size */
  isFull() {
    return this.#members.length >= this.#maxMembers;
  }

  /** @returns {boolean} true if the group was closed */
  isClosed() {
    return this.#closed;
  }

  #close() {
    this.#closed = true;
  }

  #notifyObservers(message) {
    for (const observer of [...this.#observers]) {
      observer.update(this, message);
    }
  }
}
