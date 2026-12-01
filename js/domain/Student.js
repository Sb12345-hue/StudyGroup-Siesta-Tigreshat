// js/domain/Student.js · Owners: Era (update, notifications) · Sibora (account fields)
import { GroupObserver } from '../observers/GroupObserver.js';

/** A student account. ConcreteObserver in the Observer pattern. */
export class Student extends GroupObserver {
  /**
   * @param {number} id unique student id
   * @param {string} name full name
   * @param {string} email login email
   * @param {string} salt random salt (Sibora)
   * @param {string} hash PBKDF2 hash of the password (Sibora)
   */
  constructor(id, name, email, salt, hash) {
    super();
    this.id = id;
    this.name = name;
    this.email = email;
    this.salt = salt;
    this.hash = hash;
    this.notifications = [];
  }

  /** Receives a message from a group and adds it to the notifications list (Era). */
  update(group, message) { throw new Error('not implemented'); }

  /** @returns {number} how many notifications are unread (Era) */
  unreadCount() { throw new Error('not implemented'); }

  /** Marks every notification as read (Era). */
  markAllRead() { throw new Error('not implemented'); }
}
