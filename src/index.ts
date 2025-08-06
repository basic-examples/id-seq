import * as createRBTree from "functional-red-black-tree";
import { Tree } from "functional-red-black-tree";

interface Handle {
  lowerKey: number;
  upperKey: number;
}

export class IdSeq {
  private lower: Tree<number, Handle>;

  constructor() {
    this.lower = createRBTree();
  }

  acquire(): { seq: number; release: () => void } {
    const lowest = this.lower.ge(0).node;
    if (!lowest) {
      const newHandle: Handle = { lowerKey: 0, upperKey: 0 };
      this.lower = this.lower.insert(0, newHandle);
      return { seq: 0, release: IdSeq.once(() => this.release(0)) };
    }
    if (lowest.key !== 0) {
      if (lowest.key === 1) {
        lowest.value.lowerKey = 0;
        this.lower = this.lower.remove(1);
        this.lower = this.lower.insert(0, lowest.value);
      } else {
        const newHandle: Handle = { lowerKey: 0, upperKey: 0 };
        this.lower = this.lower.insert(0, newHandle);
      }
      return { seq: 0, release: IdSeq.once(() => this.release(0)) };
    } else {
      const seq = lowest.value.upperKey + 1;
      const next = this.lower.get(seq + 1);
      if (next) {
        this.lower = this.lower.remove(next.lowerKey);
        lowest.value.upperKey = next.upperKey;
      } else {
        const newHandle: Handle = { lowerKey: seq, upperKey: seq };
        this.lower = this.lower.insert(seq, newHandle);
      }
      return { seq, release: IdSeq.once(() => this.release(seq)) };
    }
  }

  private release(seq: number) {
    const handle = this.lower.le(seq).node!;
    if (handle.value.lowerKey === seq && handle.value.upperKey === seq) {
      this.lower = this.lower.remove(seq);
    } else if (handle.value.lowerKey === seq) {
      this.lower = this.lower.remove(seq);
      this.lower = this.lower.insert(seq + 1, handle.value);
      handle.value.lowerKey = seq + 1;
    } else if (handle.value.upperKey === seq) {
      handle.value.upperKey = seq - 1;
    } else {
      const newHandle: Handle = {
        lowerKey: seq + 1,
        upperKey: handle.value.upperKey,
      };
      handle.value.upperKey = seq - 1;
      this.lower = this.lower.insert(seq + 1, newHandle);
    }
  }

  static once(fn: () => void) {
    let called = false;
    return () => {
      if (!called) {
        called = true;
        fn();
      }
    };
  }
}
