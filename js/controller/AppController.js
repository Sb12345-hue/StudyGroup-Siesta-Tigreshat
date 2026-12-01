// js/controller/AppController.js · Owner: Dea
// Every screen talks only to this class. It catches errors and returns them as messages.

export class AppController {
  constructor(store, auth, manager) {
    this.store = store;
    this.auth = auth;
    this.manager = manager;
  }

  /** @returns {Student|null} the logged-in student (from sessionStorage) */
  currentStudent() { throw new Error('not implemented'); }

  async register(name, email, password) { throw new Error('not implemented'); }
  async login(email, password) { throw new Error('not implemented'); }
  logout() { throw new Error('not implemented'); }

  createGroup(name, courseCode, maxMembers) { throw new Error('not implemented'); }
  joinGroup(groupId) { throw new Error('not implemented'); }
  leaveGroup(groupId) { throw new Error('not implemented'); }
  addSession(groupId, start, location) { throw new Error('not implemented'); }

  browseGroups(options) { throw new Error('not implemented'); }
  getMyGroups() { throw new Error('not implemented'); }
  getGroup(groupId) { throw new Error('not implemented'); }

  getNotifications() { throw new Error('not implemented'); }
  markNotificationsRead() { throw new Error('not implemented'); }
}
