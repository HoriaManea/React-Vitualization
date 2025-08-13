import React, { useState, useCallback } from "react";
import { List, AutoSizer } from "react-virtualized";

function generateList(size) {
  return Array.from({ length: size }, (_, index) => `Item ${index + 1}`);
}

export const VirtualizedListExample = () => {
  const [items, setItems] = useState([]);
  const [triggerRerender, setTriggerRerender] = useState(false);

  const handleGenerateList = () => {
    setItems(generateList(1000)); // Generates 10,000 items
    setTimeout(() => {
      setTriggerRerender((prev) => !prev); // Trigger a re-render after 1 second
    }, 1000);
  };

  const rowRender = useCallback(
    ({ key, index, style }) => {
      <div key={key} style={style}>
        {items[index]}
      </div>;
    },
    [items]
  );

  return (
    <div>
      <button onClick={handleGenerateList}>Generate Large List</button>
      <div style={{ width: "100%", heght: "400px" }}>
        <AutoSizer>
          {({ width, height }) => (
            <List
              rowCount={items.length}
              rowHeight={20}
              rowRenderer={rowRender}
            />
          )}
        </AutoSizer>
      </div>
    </div>
  );
};
