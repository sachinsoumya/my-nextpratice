export const instant = false
export default async function EachBlogTypePage({searchParams}: {searchParams:Promise<{type:string}>}){

    const { type } = await searchParams;

    console.log(type);

    return (

        <div>
            <h1>Blog Type: {type}</h1>
        </div>

    )}