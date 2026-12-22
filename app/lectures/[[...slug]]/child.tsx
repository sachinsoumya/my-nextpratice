export default async function Child({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;

  if (slug?.includes("math")) {
    return (
      <div>
        <h1>Math Lecture</h1>
      </div>
    );
  }

  if (slug?.includes("physics")) {
    return (
      <div>
        <h1>Physics Lecture</h1>
      </div>
    );
  }

  return (
    <div>
      <h2>Child Component</h2>
      <p>Slug: {slug?.join(" / ")}</p>
    </div>
  );
}
