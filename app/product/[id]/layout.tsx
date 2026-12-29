const randomFunc = async () => {
  "use cache";
  return Math.floor(Math.random() * 10);
};

export default async function ProductDetailsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const id = await randomFunc();

  if (id > 0) {
    throw new Error("Error in Product Details Layout");
  }

  return (
    <div>
      <h1>New Arrivals</h1>

      {children}
    </div>
  );
}
