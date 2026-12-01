// js/data/DataStore.js · Owner: Sibora
// Saves everything in localStorage under one key. Format: see README.

const KEY = 'studygroups-v1';

export class DataStore {
  /** Saves all students, courses, groups, sessions and notifications. */
  save(state) { throw new Error('not implemented'); }

  /** Loads everything; loads the demo data the first time. Groups go through GroupFactory.restore(). */
  load() { throw new Error('not implemented'); }

  /** Brings back the demo data ("Reset demo data" link). */
  reset() { throw new Error('not implemented'); }
}
