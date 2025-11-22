import { useState } from "react";

export default function PackingList({ items, deleteItem, checkItem, clear }) {
  const [sort, setSortBy] = useState("description");

  let sortedItems;

  if (sort === "input") {
    sortedItems = items;
  }
  if (sort === "description") {
    sortedItems = items
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  }

  if (sort === "packed") {
    sortedItems = items
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));
  }

  return (
    <>
      <div className="list">
        <ul>
          {sortedItems.map((item) => (
            <Item
              item={item}
              deleteItem={deleteItem}
              checkItem={checkItem}
              key={item.id}
            />
          ))}
        </ul>
        <div className="actions">
          <select value={sort} onChange={(e) => setSortBy(e.target.value)}>
            <option value="input">Sort by input order.</option>
            <option value="description">Sort by description.</option>
            <option value="packed">Sort by packed status.</option>
          </select>
          <button onClick={() => clear({ items })}>Clear</button>
        </div>
      </div>
    </>
  );
}

function Item({ item, deleteItem, checkItem }) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          id={item.id}
          name={item.description}
          value={item.packed}
          onChange={() => checkItem(item.id)}
        />
        &nbsp;
        <span
          style={
            item.packed
              ? { textDecoration: "line-through" }
              : { textDecoration: "" }
          }
        >
          {item.quantity}&nbsp;
          {item.description}
        </span>
      </label>
      <button onClick={() => deleteItem(item.id)}>❌</button>
    </li>
  );
}
