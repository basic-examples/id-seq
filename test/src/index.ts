import { IdSeq } from "id-seq";

function assert(condition: boolean) {
  if (!condition) {
    throw new Error("Assertion failed");
  }
}

(() => {
  //                              idSeq stat
  const idSeq = new IdSeq(); //   (empty)
  const id1 = idSeq.acquire(); // 0
  assert(id1.seq === 0);
  id1.release(); //               (empty)
  const id2 = idSeq.acquire(); // 0
  assert(id2.seq === 0);
  const id3 = idSeq.acquire(); // 0~1
  assert(id3.seq === 1);
  id2.release(); //               1
  id3.release(); //               (empty)
  const id4 = idSeq.acquire(); // 0
  assert(id4.seq === 0);
  const id5 = idSeq.acquire(); // 0~1
  assert(id5.seq === 1);
  id4.release(); //               1
  const id6 = idSeq.acquire(); // 0~1
  assert(id6.seq === 0);
  const id7 = idSeq.acquire(); // 0~2
  assert(id7.seq === 2);
  id5.release(); //               0, 2
  const id8 = idSeq.acquire(); // 0~2
  assert(id8.seq === 1);
  const id9 = idSeq.acquire(); // 0~3
  assert(id9.seq === 3);
  const id10 = idSeq.acquire(); // 0~4
  assert(id10.seq === 4);
})();
