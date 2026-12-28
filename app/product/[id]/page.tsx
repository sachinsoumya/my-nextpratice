export const instant =false;

export async function generateMetaData({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const res = await fetch("https://jsonplaceholder.typicode.com/posts/" + id);

  const data = await res.json();

  return {
    title: `Product title ${data.title}`,
    description: `Product description ${data.body}`,
  };
}

const ProductCardDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  if(Number(id) > 100){
    throw new Error("Error in Product card details page");
  }

  const res = await fetch("https://jsonplaceholder.typicode.com/posts/" + id);

  const data = await res.json();
  
  return (
    <div>
      <h1>Product Card Details - {id}</h1>
      <p>{data.title}</p>
      <p>{data.body}</p>

    </div>
  );
};

export default ProductCardDetails;
