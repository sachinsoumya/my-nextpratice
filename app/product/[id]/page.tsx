const ProductCardDetails = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;

  return (
    <div>
        
      <h1>Product Card Details - {id}</h1>
    </div>
  );
};

export default ProductCardDetails;
