// js/services/AuthService.js · Owner: Sibora
// Passwords are hashed with Web Crypto (crypto.subtle, PBKDF2) and a random salt per student.

export class AuthService {
  constructor(students) {
    this.students = students;
  }

  /** Creates an account. Throws "Email already in use". */
  async register(name, email, password) { throw new Error('not implemented'); }

  /** Checks email and password and returns the Student. Throws "Wrong email or password". */
  async login(email, password) { throw new Error('not implemented'); }

  /** Logs the current student out. */
  logout() { throw new Error('not implemented'); }

  /** @returns {Promise<string>} PBKDF2 hash of the password with this salt */
  async hashPassword(password, salt) { throw new Error('not implemented'); }

  /** @returns {string} a new random salt */
  makeSalt() { throw new Error('not implemented'); }
}
