type Product = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const ProductPage = async () => {
  const data = await fetch("https://jsonplaceholder.typicode.com/posts");

  const products = await data.json();

  // if (products.length > 10) {
  //   throw new Error("Error in product page");
  // }

  // console.log(products);

  return (
    <div>
      {products.map((product: Product) => {
        return (
          <div key={product.id}>
            <h1>{product.title}</h1>
            <p>{product.body}</p>
          </div>
        );
      })}

      {/* <div>{products[0]?.title}</div> */}
    </div>
  );
};

export default ProductPage;
