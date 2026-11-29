import { GroupObserver } from './GroupObserver.js';

/**
 * Second observer: logs group events. Added without changing StudyGroup:
 * just call group.attach(new LoggingObserver()).
 */
export class LoggingObserver extends GroupObserver {
  #sink;
  #entries = [];

  /**
   * @param {(line: string) => void} [sink] where log lines go (default: console.log)
   */
  constructor(sink = (line) => console.log(line)) {
    super();
    this.#sink = sink;
  }

  /**
   * Writes one log line for the event.
   * @param {object} group the StudyGroup that changed
   * @param {string} message what happened
   */
  update(group, message) {
    const line = `[LOG] Group #${group.id} "${group.name}": ${message}`;
    this.#entries.push(line);
    this.#sink(line);
  }

  /** @returns {string[]} every line logged so far */
  get entries() {
    return [...this.#entries];
  }
}
