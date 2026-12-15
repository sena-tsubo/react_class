export const generateMetadata = async ({ params }) => {
  const { id } = await params;
  return {
    title: `Item${id}`,
  };
};

const Item = async ({ params }) => {
  const { id } = await params;
  return <h1>Item{id}ページ</h1>;
};

export default Item;
