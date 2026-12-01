// js/services/GroupFactory.js · Owner: Dea
// Simple Factory: the only place that creates StudyGroup objects.
import { StudyGroup, FACTORY_KEY } from '../domain/StudyGroup.js';

export class GroupFactory {
  /**
   * Checks the input and creates a new group. Throws an Error with a clear message
   * (e.g. "Group size must be between 2 and 12").
   */
  create(name, course, organiser, maxMembers) { throw new Error('not implemented'); }

  /** Rebuilds a group loaded from storage (used by DataStore). */
  restore(savedGroup, students, courses) { throw new Error('not implemented'); }

  /** Throws when the input is not valid. */
  validate(name, course, maxMembers) { throw new Error('not implemented'); }
}
