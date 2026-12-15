export const generateMetadata = async ({ params }) => {
  const { id } = await params;
  const response = await fetch(`http://localhost:3000/api?id=${id}`);
  const item = await response.json();
  return {
    title: item.name,
  };
};

import { notFound } from "next/navigation";

const Item = async ({ params }) => {
  const { id } = await params;
  const response = await fetch(`http://localhost:3000/api?id=${id}`);
  if (response.status === 404) {
    notFound();
  }
  const item = await response.json();
  return (
    <div>
      <h2>{item.name}</h2>
      <p>価格: {item.price}円</p>
    </div>
  );
};

export default Item;
