/**
 * Observer interface. JavaScript has no interfaces, so this is a base class
 * whose method throws; concrete observers extend it.
 *
 * STUB - owner: Era. Method names match the class diagram.
 */
export class GroupObserver {
  update(group, message) {
    throw new Error('Not implemented: GroupObserver.update');
  }
}
