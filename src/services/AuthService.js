import { Student } from '../domain/Student.js';

const MIN_PASSWORD_LENGTH = 6;

/**
 * Handles accounts and remembers who is logged in.
 * Data is kept in memory (no database, see Part 1 scope).
 */
export class AuthService {
  /** @type {Map<string, Student>} students by lower-case email */
  #students = new Map();
  #nextId = 1;
  /** @type {Student | null} */
  #currentStudent = null;

  /**
   * Creates a new account. Does not log the student in.
   * @param {string} name
   * @param {string} email
   * @param {string} password
   * @returns {Student}
   * @throws {Error} if a field is invalid or the email is already registered
   */
  register(name, email, password) {
    const cleanName = (name ?? '').trim();
    const key = AuthService.#normalise(email);

    if (cleanName === '') throw new Error('Name is required');
    if (!key.includes('@')) throw new Error('A valid email is required');
    if ((password ?? '').length < MIN_PASSWORD_LENGTH) {
      throw new Error(`Password must be at least ${MIN_PASSWORD_LENGTH} characters`);
    }
    if (this.#students.has(key)) throw new Error('Email is already registered');

    const student = new Student(this.#nextId++, cleanName, key, password);
    this.#students.set(key, student);
    return student;
  }

  /**
   * Logs a student in. The same error is used for an unknown email and a
   * wrong password, so the message does not reveal which accounts exist.
   * @param {string} email
   * @param {string} password
   * @returns {Student}
   * @throws {Error} if the email or password is wrong
   */
  login(email, password) {
    const student = this.#students.get(AuthService.#normalise(email));
    if (!student || !student.checkPassword(password ?? '')) {
      throw new Error('Invalid email or password');
    }
    this.#currentStudent = student;
    return student;
  }

  /**
   * Logs the current student out.
   * @throws {Error} if nobody is logged in
   */
  logout() {
    if (this.#currentStudent === null) throw new Error('Not logged in');
    this.#currentStudent = null;
  }

  /**
   * @returns {Student | null} the logged-in student, or null (multiplicity 0..1)
   */
  getCurrentStudent() {
    return this.#currentStudent;
  }

  /** @param {string} email */
  static #normalise(email) {
    return (email ?? '').trim().toLowerCase();
  }
}
