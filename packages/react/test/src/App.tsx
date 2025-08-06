import { IdSeq } from "id-seq";
import { useIdSeq, useIdSeqManager } from "id-seq-react";
import { JSX, useState } from "react";

function useCounter() {
  const [count, setCount] = useState(0);
  return () => (setCount(count + 1), count);
}

interface Instance {
  key: number;
  element: JSX.Element;
}

export function App() {
  const idSeq = useIdSeqManager();
  const counter = useCounter();
  const [instances, setInstances] = useState<Instance[]>([]);

  return (
    <div>
      {instances.map(({ key, element }) => (
        <div key={key}>{element}</div>
      ))}
      <button
        onClick={() => {
          const key = counter();
          setInstances((instances) => [
            ...instances,
            {
              key,
              element: (
                <ListItem
                  idSeq={idSeq}
                  removeSelf={() => {
                    setInstances((instances) =>
                      instances.filter(({ key: k }) => k !== key)
                    );
                  }}
                />
              ),
            },
          ]);
        }}
      >
        Add
      </button>
    </div>
  );
}

interface ListItemProps {
  idSeq: IdSeq;
  removeSelf: () => void;
}

function ListItem({ idSeq, removeSelf }: ListItemProps) {
  const id = useIdSeq(idSeq);
  return (
    <div>
      Sequence: {id} <button onClick={removeSelf}>remove</button>
    </div>
  );
}
