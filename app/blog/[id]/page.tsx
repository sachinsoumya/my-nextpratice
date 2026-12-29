import Link from "next/link";

export const instant = false;
export default async function EachBlogPage({
  params,
  searchParams,
}: {
  params: { id: string | number };
  searchParams: { type: string };
}) {
  const { id } = await params;
  const { type } = await searchParams;

  if(Number(id) >1){
    throw new Error("Error in Blog Page");
  }

  console.log(id);
  console.log(type);

  const categories = ["Cricket", "Politics", "Cooking", "Filmy"];

  return (
    <div>
      <h1>{id}- This is the blog page content.</h1>
      <div className="flex  gap-4 justify-around flex-wrap">
        {categories.map((cat, index)=>(
          <Link key={index} href={`/blog/${id}?type=${cat}`}>
            <div className="border border-black p-4 rounded-lg "> {cat} </div>
          </Link>
        ))}
       
      </div>

      {type && <div>{type}</div>}
    </div>
  );
}
