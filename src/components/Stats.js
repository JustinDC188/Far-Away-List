export default function Stats({ numOfItems, items }) {
  const itemsPacked = items.filter((item) => item.packed).length;
  const percentage = (itemsPacked / numOfItems) * 100;

  if (items.length)
    return (
      <footer className="stats">
        <em>
          {percentage === 100
            ? "You've got everything ready to go!"
            : `
        💼 You have ${numOfItems} items on your list and you already packed 
        ${itemsPacked} (${Math.floor(percentage)}%)`}
        </em>
      </footer>
    );
  else
    return (
      <p className="stats">
        <em>Start adding some items to your packing list.</em>
      </p>
    );
}
