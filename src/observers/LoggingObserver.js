import { GroupObserver } from './GroupObserver.js';

/**
 * Second observer: logs group events. Added without changing StudyGroup.
 *
 * STUB - owner: Era. Method names match the class diagram.
 */
export class LoggingObserver extends GroupObserver {
  update(group, message) {
    throw new Error('Not implemented: LoggingObserver.update');
  }
}
