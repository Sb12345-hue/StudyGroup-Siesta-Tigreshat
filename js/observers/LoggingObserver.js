// js/observers/LoggingObserver.js · Owner: Era
// Extension: added without changing StudyGroup.
import { GroupObserver } from './GroupObserver.js';

/** Writes every group event to the console. */
export class LoggingObserver extends GroupObserver {
  /** @inheritdoc */
  update(group, message) {
    throw new Error('not implemented');
  }
}
