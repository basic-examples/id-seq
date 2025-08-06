import { IdSeq } from "id-seq";
import { useEffect, useRef } from "react";

export function useIdSeqManager() {
  const ref = useRef<IdSeq>(null);
  useEffect(
    () => () => {
      ref.current = null;
    },
    []
  );
  if (ref.current === null) {
    ref.current = new IdSeq();
  }
  return ref.current;
}

export function useIdSeq(idSeq: IdSeq): number {
  const ref = useRef<ReturnType<IdSeq["acquire"]>>(null);
  useEffect(
    () => () => {
      if (ref.current !== null) {
        ref.current.release();
      }
      ref.current = null;
    },
    []
  );
  if (ref.current === null) {
    ref.current = idSeq.acquire();
  }
  return ref.current.seq;
}
